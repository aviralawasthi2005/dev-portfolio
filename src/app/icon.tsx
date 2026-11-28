import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F4F1EA",
          border: "4px solid #1A1A1A",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 14,
            height: 14,
            backgroundColor: "#D9480F",
          }}
        />
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            color: "#1A1A1A",
            fontFamily: "Georgia, serif",
          }}
        >
          AA
        </span>
      </div>
    ),
    {
      ...size,
    }
  );
}
