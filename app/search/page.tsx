export const dynamic = 'force-dynamic';

import { createUser, getMatches } from "@/actions/user.actions";
import { redirect } from "next/navigation";
import Link from "next/link";
import ConnectButton from "@/components/ConnectButton";
import FilterBar from "@/components/FilterBar";
import InviteFriends from "@/components/InviteFriends";
import LineDot from "@/components/LineDot";
import SharedRoute from "@/components/SharedRoute";

export default async function SearchPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ time?: string, gender?: string, mode?: string }> 
}) {
  const params = await searchParams;
  const user = await createUser();
  
  if (!user) redirect("/");
  if (!user.onboarded) redirect("/onboarding");

  const matches = await getMatches(
      params.time === "true", 
      params.gender,
      params.mode
  );
  
  const isVerified = user.isVerified;
  const isFiltered = params.time === "true" || params.mode === "route" || (!!params.gender && params.gender !== "all");

  return (
    <div className="min-h-screen p-6 pb-32 font-sans overflow-x-hidden bg-(--bg-paper) transition-colors duration-300">
      
      {/* --- HEADER --- */}
      <div className="relative mb-8 text-center -rotate-1">
        <div className="inline-block relative">
            {/* Dark Mode: Text becomes White */}
            <h1 className="font-kalam text-4xl sm:text-5xl font-bold  relative z-10 drop-shadow-sm transition-colors">
                Find Travelers
            </h1>
            {/* Highlighter: Blue -> Dark Blue */}
            <div className="absolute bottom-2 left-0 w-full h-4 bg-[#b3e5fc] dark:bg-blue-900/50 z-0 transform "></div>
        </div>
        <p className="font-hand text-xl mt-1 transition-colors">
            Going to <span className="font-bold font-kalam underline decoration-wavy decoration-green-500 dark:decoration-green-800 ">{user.collegeStation}</span>
        </p>
      </div>

      {/* --- FILTER BAR --- */}
      <div className="mb-8 ">
         <FilterBar />
      </div>
      
      {/* --- UNVERIFIED WARNING --- */}
      {!isVerified && (
          <div className="mb-8 mx-auto max-w-sm bg-red-50 dark:bg-red-900/20 border-2 border-red-800 dark:border-red-500 border-dashed p-4  shadow-sm relative transition-colors">
             <div className="absolute -top-3 -left-3 w-8 h-8 bg-red-500 rounded-full border-2 border-black flex items-center justify-center text-white font-bold">!</div>
             <p className="font-hand text-xl font-bold text-red-800 dark:text-red-400">Guest Mode</p>
             <p className="text-sm font-sans mb-3 text-red-900 dark:text-red-200">Travel time is hidden until you verify your ID.</p>
             <Link href="/verify-id">
                 <button className="text-xs font-bold underline text-red-700 dark:text-red-300 hover:text-red-900 cursor-pointer">Verify Now</button>
             </Link>
          </div>
      )}

      {/* --- THE CARDS --- */}
      <div className="space-y-6 max-w-md mx-auto">
        
        {matches.length === 0 && (
            <div className="text-center py-8">
                <div className="text-4xl mb-3">🍃</div>
                <p className="font-hand text-2xl">{isFiltered ? "No one matches these filters" : "You're early!"}</p>
                <p className="text-sm mt-1 mb-6 max-w-xs mx-auto">
                    {isFiltered ? "Try removing a filter, or bring someone along." : "No one on your route yet. Bring a friend from your college."}
                </p>
                <InviteFriends />
                {isFiltered && (
                    <Link href="/search" className="block mt-4 text-sm font-bold underline">Clear filters</Link>
                )}
            </div>
        )}

        {matches.map((match: any, index: number) => {
            
            
            let displayTime = match.startTime;
            let isLive = false;
            
            if (match.todaysTime && match.lastStatusUpdate) {
                const statusDate = new Date(match.lastStatusUpdate);
                const today = new Date();
                if (statusDate.getDate() === today.getDate() && statusDate.getMonth() === today.getMonth()) {
                    displayTime = match.todaysTime;
                    isLive = true;
                }
            }

            return (
            // 🎨 CARD BG: bg-white -> dark:bg-slate-800
            <div key={match.clerkId} className={`paper-card p-5 relative bg-white dark:bg-slate-800 transition-all duration-300 hover:z-10`}>
                
                {/* Tape: Adjusted transparency for dark mode */}
                <div className="tape dark:bg-white/10 dark:border-white/20"></div>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 mt-2 gap-3">
                    <div className="flex items-center gap-3">
                        <img src={match.imageUrl} className="w-14 h-14 rounded-full border-2 border-slate-900 dark:border-slate-500 object-cover bg-slate-100" />
                        <div>
                           <div className="flex flex-col justify-center">
    
    {/* 1. NAME (Top row) */}
                                <div className="flex items-center gap-2 mb-1.5">
                                    <h3 className="font-hand text-2xl font-bold leading-none">
                                        {match.firstName}
                                    </h3>
                                </div>
                                
                                {/* 2. BADGE & STATION (Stacked beneath the name) */}
                                <div className="flex flex-col items-start gap-1.5">
                                    
                                    {/* VERIFICATION BADGE */}
                                    {match.isVerified ? (
                                        <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-500 text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full inline-flex w-fit shadow-sm">
                                            ✓ Verified
                                        </span>
                                    ) : (
                                        <span className="bg-red-100 dark:bg-red-700 text-red-500 dark:text-red-300 border border-red-300 dark:border-red-500 text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full inline-flex w-fit shadow-sm">
                                            Unverified
                                        </span>
                                    )}

                                    {/* HOME STATION TAG */}
                                    <span className="text-[12px] font-mono border border-slate-300 dark:border-slate-600 px-1.5 py-0.5 rounded opacity-80 inline-flex w-fit bg-slate-50/50 dark:bg-slate-800/50">
                                        <LineDot line={match.homeLine} />FROM: {match.homeStation}
                                    </span>
                                    
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- TIME STAMP --- */}
                    <div className="self-end sm:self-auto text-right shrink-0 w-fit ml-auto">
                        {isVerified && displayTime ? (
                            <>
                                {/* Time Box: Slate-100 -> Slate-700 */}
                                <div className={`border-2 border-slate-900 dark:border-slate-400 px-2 py-1 rounded-lg transform  ${isLive ? "bg-green-100 dark:bg-green-900/40" : "bg-slate-100 dark:bg-slate-700"}`}>
                                    <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">{displayTime}</span>
                                </div>
                                {isLive && <p className="font-hand text-xs text-green-600 dark:text-green-400 font-bold mt-1">Live!</p>}
                            </>
                        ) : (
                            // Locked State
                            <div className="border-2 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded-lg transform  opacity-80 flex items-center gap-1 cursor-not-allowed" title="Verify ID to see time">
                                <span className="font-mono text-sm font-bold text-slate-400 dark:text-slate-500">Locked</span>
                                <span className="text-xs">🔒</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* ROUTE YOU SHARE */}
                <SharedRoute
                    shared={match.shared}
                    meetAt={match.collegeStation === user.collegeStation ? user.collegeStation : undefined}
                />

                {/* BIO: Yellow Note -> Dark Translucent Note */}
                {match.bio && (
                    <div className="mb-4 bg-yellow-100 p-3 border-l-2 border-slate-300 dark:border-slate-600 font-hand text-lg text-slate-700  leading-tight">
                        "{match.bio}"
                    </div>
                )}

                {/* --- FOOTER --- */}
                <div className="pt-3 border-t-2 border-dashed border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                        CONNECTIONS: {match.friendsCount || 0}
                    </span>

                    {(() => {
                        if (match.isFriend) return <span className="font-hand font-bold text-green-600 dark:text-green-400 text-lg">Friends! ✓</span>;
                        if (match.hasIncomingRequest) return <Link href="/mates"><button className="btn-sketch px-4 py-1 text-sm font-bold">Accept Request</button></Link>;
                        return <ConnectButton receiverId={match.clerkId} isPending={match.hasPendingRequest} />;
                    })()}
                </div>

            </div>
            )
        })}
      </div>
    </div>
  );
}