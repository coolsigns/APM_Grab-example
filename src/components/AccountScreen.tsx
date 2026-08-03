import React from 'react';
import { ArrowLeft, User, Shield, Award, MapPin, CreditCard, LogOut, ChevronRight } from 'lucide-react';

interface AccountScreenProps {
  onBack: () => void;
  onOpenLocations: () => void;
}

export const AccountScreen: React.FC<AccountScreenProps> = ({
  onBack,
  onOpenLocations,
}) => {
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="border-b-4 border-black pb-4 flex justify-between items-center">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-black/60 block">
            // PROFILE // USER CREDENTIALS
          </span>
          <h1 className="text-3xl font-black uppercase tracking-tight text-black">
            ACCOUNT PROFILE
          </h1>
        </div>
        <button
          onClick={onBack}
          className="bg-black text-[#00FF00] border-2 border-black px-3 py-1.5 text-xs font-black uppercase tracking-widest hover:bg-[#00FF00] hover:text-black transition-colors flex items-center gap-1 shadow-[2px_2px_0px_0px_#000]"
        >
          <ArrowLeft className="w-4 h-4" />
          HOME
        </button>
      </div>

      {/* User Hero Banner */}
      <div className="bg-black text-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_#00FF00] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-[#00FF00] text-black border-2 border-black flex items-center justify-center font-black text-2xl">
            CQ
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black uppercase tracking-tight">
                CHERYL QU
              </h2>
              <span className="bg-[#00FF00] text-black text-[10px] font-mono font-black uppercase px-2 py-0.5 border border-black">
                PLATINUM TIER
              </span>
            </div>
            <p className="text-xs font-mono font-bold text-[#00FF00] mt-1">
              CHERYL.QU@GMAIL.COM // REGION: SG-01
            </p>
          </div>
        </div>

        <div className="bg-white text-black border-2 border-black px-4 py-2 font-mono text-xs font-black uppercase">
          ID: #882-004-X
        </div>
      </div>

      {/* Account Settings Menu */}
      <div className="space-y-3">
        <button
          onClick={onOpenLocations}
          className="w-full bg-white border-4 border-black p-4 flex justify-between items-center shadow-[4px_4px_0px_0px_#000] hover:bg-[#00FF00] hover:shadow-[2px_2px_0px_0px_#000] transition-all text-left group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-[#00FF00] flex items-center justify-center border-2 border-black">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-black">
                SAVED DELIVERY ADDRESSES
              </h3>
              <p className="text-xs font-mono font-bold text-black/70">
                CURRENT LOCATION, HOME, WORK, GYM
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-black" />
        </button>

        <div
          onClick={() => alert("GrabRewards Tier: Platinum • 2,480 Points")}
          className="w-full bg-white border-4 border-black p-4 flex justify-between items-center shadow-[4px_4px_0px_0px_#000] hover:bg-[#00FF00] hover:shadow-[2px_2px_0px_0px_#000] transition-all text-left cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-[#00FF00] flex items-center justify-center border-2 border-black">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-black">
                GRABREWARDS PLATINUM STATUS
              </h3>
              <p className="text-xs font-mono font-bold text-black/70">
                2.5X POINTS MULTIPLIER ACTIVE
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-black" />
        </div>

        <div
          onClick={() => alert("Biometrics & 2FA security enabled for GrabPay")}
          className="w-full bg-white border-4 border-black p-4 flex justify-between items-center shadow-[4px_4px_0px_0px_#000] hover:bg-[#00FF00] hover:shadow-[2px_2px_0px_0px_#000] transition-all text-left cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-[#00FF00] flex items-center justify-center border-2 border-black">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-black">
                SECURITY & BIOMETRICS
              </h3>
              <p className="text-xs font-mono font-bold text-black/70">
                PIN, FACE ID & TRUSTED DEVICES
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-black" />
        </div>
      </div>
    </div>
  );
};
