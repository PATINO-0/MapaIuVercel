// components/RunMapAsync.ts
import dynamic from "next/dynamic";
const RunMap = dynamic(() => import("./RunMap"), { ssr: false });
export default RunMap;
