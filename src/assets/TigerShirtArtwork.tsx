import Svg, { Circle, Ellipse, Path, Text as SvgText } from 'react-native-svg';

type TigerShirtArtworkProps = {
  color: string;
  width: number;
  height: number;
};

export function TigerShirtArtwork({ color, width, height }: TigerShirtArtworkProps) {
  const shirtOutline = color === '#ffffff' ? '#d9d9d9' : color;

  return (
    <Svg
      accessibilityLabel="T-shirt with a tiger graphic"
      height={height}
      role="img"
      viewBox="0 0 360 380"
      width={width}
    >
      <Path
        d="M124 43 157 28c4 19 13 30 23 30s19-11 23-30l33 15 36 27 47 67-36 25-32-37-4 183H113l-4-183-32 37-36-25 47-67z"
        fill={color}
        stroke={shirtOutline}
        strokeLinejoin="round"
        strokeWidth={color === '#ffffff' ? 2 : 0}
      />
      <Path
        d="M157 29c4 19 13 29 23 29s19-10 23-29"
        fill="none"
        stroke={color === '#ffffff' ? '#c7c7c7' : '#9c1727'}
        strokeLinecap="round"
        strokeWidth={7}
      />
      <Path d="m145 141-14-26 28 11m56 15 14-26-28 11" fill="#dc873e" stroke="#181818" strokeWidth={4} />
      <Path
        d="M180 125c-25 0-43 19-43 44 0 21 14 42 43 56 29-14 43-35 43-56 0-25-18-44-43-44Z"
        fill="#e2c29f"
        stroke="#181818"
        strokeWidth={4}
      />
      <Path d="m160 135-11 13 16-5m35-8 11 13-16-5M155 166l16 5m38-5-16 5M180 130v20" fill="none" stroke="#181818" strokeWidth={5} />
      <Ellipse cx={164} cy={162} fill="#181818" rx={5} ry={4} />
      <Ellipse cx={196} cy={162} fill="#181818" rx={5} ry={4} />
      <Path d="m173 178 7-5 7 5-7 6z" fill="#181818" />
      <Path d="M180 184v9m0 0c-8 7-13 3-16 0m16 0c8 7 13 3 16 0" fill="none" stroke="#181818" strokeLinecap="round" strokeWidth={3} />
      <Circle cx={155} cy={183} fill="#f3e7d8" r={12} />
      <Circle cx={205} cy={183} fill="#f3e7d8" r={12} />
      <Path d="m150 177-12-5m13 11-13 2m72-8 12-5m-13 11 13 2" fill="none" stroke="#181818" strokeWidth={3} />
      <SvgText
        fill="#171717"
        fontFamily="Arial"
        fontSize={18}
        fontWeight="bold"
        letterSpacing={2}
        textAnchor="middle"
        x={180}
        y={226}
      >
        TIGER
      </SvgText>
      <Path d="M121 300h118" fill="none" opacity={0.25} stroke="#000000" strokeWidth={1} />
    </Svg>
  );
}
