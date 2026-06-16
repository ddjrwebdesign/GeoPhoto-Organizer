import re
import sys
import os

from youtube_transcript_api import YouTubeTranscriptApi
from youtube_transcript_api._errors import (
    TranscriptsDisabled,
    NoTranscriptFound,
    YouTubeRequestFailed,
)


def extract_video_id(url):
    """Extract video ID from a YouTube URL."""
    patterns = [
        r'(?:v=|youtu\.be/)([A-Za-z0-9_-]{11})',
        r'(?:embed/)([A-Za-z0-9_-]{11})',
    ]
    for pattern in patterns:
        m = re.search(pattern, url)
        if m:
            return m.group(1)
    # Assume the input is already a video ID
    if re.match(r'^[A-Za-z0-9_-]{11}$', url):
        return url
    return None


def fetch_transcript(video_id, languages=('en', 'en-US', 'en-GB')):
    """Fetch transcript entries for a video, trying manual then auto-generated."""
    api = YouTubeTranscriptApi()
    try:
        transcript_list = api.list(video_id)
        # Try manual subtitles first, then auto-generated
        try:
            transcript = transcript_list.find_manually_created_transcript(list(languages))
        except NoTranscriptFound:
            transcript = transcript_list.find_generated_transcript(list(languages))
        return transcript.fetch()
    except (TranscriptsDisabled, NoTranscriptFound) as e:
        raise RuntimeError(f"No English transcript available: {e}")
    except YouTubeRequestFailed as e:
        raise RuntimeError(
            f"YouTube blocked the request (403). This is common on server/sandbox IPs.\n"
            f"Run this script from your local machine instead.\n"
            f"Original error: {e}"
        )


def format_transcript(entries):
    """Convert transcript entries to clean readable text."""
    lines = []
    for entry in entries:
        text = entry.text.strip()
        text = re.sub(r'\s+', ' ', text)
        if text:
            lines.append(text)
    return '\n'.join(lines)


def extract_transcript(url, output_dir='.'):
    video_id = extract_video_id(url)
    if not video_id:
        raise ValueError(f"Could not extract video ID from: {url}")

    print(f"Fetching transcript for video ID: {video_id}")
    entries = fetch_transcript(video_id)
    text = format_transcript(entries)

    out_path = os.path.join(output_dir, f'transcript_{video_id}.txt')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(f"Video ID: {video_id}\n")
        f.write(f"URL: {url}\n")
        f.write("=" * 60 + "\n\n")
        f.write(text)
        f.write("\n")

    print(f"Transcript saved to: {out_path}")
    print(f"Total lines: {len(entries)}")
    return out_path


if __name__ == '__main__':
    url = sys.argv[1] if len(sys.argv) > 1 else 'https://youtu.be/C3-4llQYT8o'
    try:
        extract_transcript(url, output_dir=os.path.dirname(os.path.abspath(__file__)))
    except RuntimeError as e:
        print(f"Error: {e}")
        sys.exit(1)
