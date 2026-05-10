"use client";

import React from "react";
import { NeoButton } from "./NeoButton";

export const FinalCTA = () => {
  return (
    <section id="waitlist" className="py-24 px-6 md:px-12 bg-primary dot-pattern border-b-2 border-text-black">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
        <h2 className="text-5xl md:text-7xl leading-tight uppercase font-cabinet">
          Be Among the First <br /> to Own <span className="text-stroke">AIBO</span>
        </h2>
        <p className="font-satoshi text-xl md:text-2xl font-bold max-w-2xl">
          Secure your spot for the Mainnet launch. Early adopters get exclusive NFT traits and early access to the pet shop.
        </p>

        <div className="w-full max-w-xl bg-ui-white brutal-border p-8 brutal-shadow-xl mt-8">
          <form className="flex flex-col gap-6 text-left" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="font-cabinet font-bold uppercase text-sm">Email Address</label>
              <input 
                type="email" 
                placeholder="dog@lover.com" 
                className="brutal-border p-4 font-satoshi font-bold focus:bg-primary/10 outline-none"
                required
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="font-cabinet font-bold uppercase text-sm">Wallet Address (Optional)</label>
              <input 
                type="text" 
                placeholder="0x..." 
                className="brutal-border p-4 font-satoshi font-bold focus:bg-primary/10 outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-cabinet font-bold uppercase text-sm">Which pet type excites you most?</label>
              <select className="brutal-border p-4 font-satoshi font-bold focus:bg-primary/10 outline-none bg-ui-white appearance-none">
                <option>Trader</option>
                <option>Yield Farmer</option>
                <option>Personal Assistant</option>
                <option>Gamer</option>
              </select>
            </div>

            <NeoButton variant="primary" size="lg" className="mt-4">
              Join Waitlist
            </NeoButton>
            
            <p className="text-[10px] font-bold text-center opacity-60 uppercase tracking-widest mt-2">
              Pay in MNT for guaranteed Mainnet registration + early NFT drop.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
