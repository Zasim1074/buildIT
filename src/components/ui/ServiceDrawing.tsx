import type { ReactNode } from "react";
import type { ServiceSlug } from "@/types";

const Box = (props: { x: number; y: number; w: number; h: number; r?: number; className?: string }) =>
  <rect x={props.x} y={props.y} width={props.w} height={props.h} rx={props.r ?? 6} pathLength={1} className={props.className} />;
const Line = ({ d, className }: { d: string; className?: string }) => <path d={d} pathLength={1} className={className} />;

// Line drawings for services without a project to show. They explain the idea and are not product screenshots.
const drawings: Partial<Record<ServiceSlug, ReactNode>> = {
  // A cluttered page behind, the same page in order in front.
  redesigns: <>
    <g className="faint">
      <Box x={60} y={40} w={330} h={220} r={12} /><Line d="M60 72H390" />
      <Box x={78} y={88} w={92} h={34} /><Box x={184} y={96} w={60} h={62} /><Box x={256} y={84} w={116} h={26} />
      <Box x={78} y={134} w={70} h={74} /><Box x={256} y={122} w={50} h={50} /><Line d="M78 224H200M78 238H160" />
    </g>
    <Box x={210} y={100} w={350} h={230} r={12} className="solid" /><Line d="M210 134H560" />
    <circle cx={228} cy={117} r={4} pathLength={1} /><circle cx={243} cy={117} r={4} pathLength={1} />
    <Line d="M236 172H372M236 192H340" className="bold" /><Line d="M236 218H350M236 232H326" />
    <Box x={236} y={252} w={82} h={28} r={14} className="fill" /><Box x={400} y={158} w={134} h={122} r={10} />
    <Line d="M400 258L440 214L468 242L490 222L534 262" />
  </>,
  // A spreadsheet that becomes one system.
  "custom-software": <>
    <g className="faint">
      <Box x={40} y={70} w={210} h={200} r={8} />
      <Line d="M40 103H250M40 136H250M40 169H250M40 202H250M40 235H250M92 70V270M145 70V270M198 70V270" />
    </g>
    <Line d="M268 170H316M304 158L316 170L304 182" className="bold" />
    <Box x={336} y={50} w={250} h={240} r={12} className="solid" /><Line d="M396 50V290" />
    <circle cx={366} cy={80} r={9} pathLength={1} /><Line d="M354 116H378M354 140H378M354 164H378" />
    <Box x={414} y={72} w={70} h={48} /><Box x={496} y={72} w={70} h={48} />
    <Line d="M414 262H566" /><Box x={426} y={210} w={18} h={52} r={3} /><Box x={458} y={180} w={18} h={82} r={3} className="fill" />
    <Box x={490} y={196} w={18} h={66} r={3} /><Box x={522} y={154} w={18} h={108} r={3} />
  </>,
  // One app on two phones.
  "mobile-applications": <>
    <g className="faint">
      <Box x={180} y={62} w={136} h={270} r={24} /><Line d="M230 78H266" />
      <Box x={196} y={100} w={104} h={64} r={10} /><Line d="M196 186H300M196 206H270M196 236H300M196 256H262" />
    </g>
    <Box x={300} y={30} w={150} h={300} r={26} className="solid" /><Line d="M354 47H396" />
    <circle cx={330} cy={84} r={11} pathLength={1} /><Line d="M350 80H410M350 91H388" />
    <Box x={318} y={112} w={114} h={78} r={12} /><Line d="M318 176L346 148L368 168L388 154L432 184" />
    <Line d="M318 212H432M318 230H396" /><Box x={318} y={254} w={114} h={34} r={17} className="fill" />
  </>,
};

export function ServiceDrawing({ slug }: { slug: ServiceSlug }) {
  return <svg className="service-drawing" viewBox="0 0 630 360" aria-hidden="true">{drawings[slug]}</svg>;
}
