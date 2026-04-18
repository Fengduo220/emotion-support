type Emotion2ImageRequest = {
  emotion_input: string;
  seed?: number;
  width?: number;
  height?: number;
};

type Emotion2ImageResponse = {
  emotion_input: string;
  raw_composition: string;
  cleaned_composition: string;
  final_prompt: string;
  image_url?: string;
  image_path?: string;
};

function joinUrl(base: string, path: string) {
  const cleanBase = base.replace(/\/+$/, '');
  const cleanPath = path.replace(/^\/+/, '');
  return `${cleanBase}/${cleanPath}`;
}

export const visualApi = {
  async generateImage(payload: Emotion2ImageRequest): Promise<Emotion2ImageResponse> {
    const apiBaseUrl = import.meta.env.VITE_VISUAL_API_BASE_URL;

    const response = await fetch(`${apiBaseUrl}/emotion2image`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        emotion_input: payload.emotion_input,
        seed: payload.seed ?? 42,
        width: payload.width ?? 1024,
        height: payload.height ?? 1024,
      }),
    });

    if (!response.ok) {
      throw new Error('视觉接口调用失败，请检查 /emotion2image。');
    }

    return (await response.json()) as Emotion2ImageResponse;
  },

  resolveImageSrc(result: Emotion2ImageResponse) {
    const apiBaseUrl = import.meta.env.VITE_VISUAL_API_BASE_URL;

    if (result.image_url) {
      if (result.image_url.startsWith('http://') || result.image_url.startsWith('https://')) {
        return result.image_url;
      }
      if (result.image_url.startsWith('/')) {
        return `${apiBaseUrl.replace(/\/+$/, '')}${result.image_url}`;
      }
      return joinUrl(apiBaseUrl, result.image_url);
    }

    if (result.image_path) {
      return joinUrl(apiBaseUrl, result.image_path);
    }

    throw new Error('视觉接口未返回 image_url 或 image_path');
  },
};