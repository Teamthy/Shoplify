import Link from "next/link";
import { Eye, Play } from "lucide-react";
import { shortenNumber } from "@/lib/utils";
import type { Livestream } from "@/db/schema";

interface Props {
    stream: Livestream | any;
}

export default function LivestreamCard({ stream }: Props) {
    return (
        <Link
            href={`/livestream/${stream.id}`}
            className="block card overflow-hidden group hover:-translate-y-0.5 transition-all duration-200"
        >
            <div className="relative aspect-[9/16] sm:aspect-video bg-surface-700 overflow-hidden">
                {stream.thumbnail ? (
                    <img
                        src={stream.thumbnail}
                        alt={stream.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-brand-500/20 to-surface-800 flex items-center justify-center">
                        <Play className="w-12 h-12 text-brand-400" />
                    </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Live badge */}
                <div className="absolute top-2 left-2">
                    {stream.status === "live" ? (
                        <span className="live-badge text-xs">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                            LIVE
                        </span>
                    ) : (
                        <span className="badge bg-surface-800/90 text-neutral-400 text-xs border border-white/10">
                            Ended
                        </span>
                    )}
                </div>

                {/* Viewer count */}
                {stream.viewerCount > 0 && (
                    <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-black/60 rounded-lg text-xs text-white">
                        <Eye className="w-3 h-3" />
                        {shortenNumber(stream.viewerCount)}
                    </div>
                )}

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="text-sm font-semibold text-white line-clamp-2">
                        {stream.title}
                    </h3>
                </div>
            </div>
        </Link>
    );
}