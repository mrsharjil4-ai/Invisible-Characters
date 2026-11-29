import { ImageResponse } from 'next/og';
import { EyeOff } from 'lucide-react';

export const size = {
  width: 48,
  height: 48,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#00a884',
          borderRadius: 12,
        }}
      >
        <EyeOff width={30} height={30} color="#ffffff" strokeWidth={2.25} />
      </div>
    ),
    {
      ...size,
    }
  );
}
