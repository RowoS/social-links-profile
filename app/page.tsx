import Image from "next/image";
import Profile from "@/public/profile.jpeg"

import ButtonLinks from "@/public/components/ButtonLinks";

export default function Home() {
  return (
    <>
      <div className="flex box-border min-h-screen bg-background">
        <main className="flex flex-col m-auto py-8 px-10 text-center bg-card-background rounded-xl">
          <Image
            src={Profile}
            alt="Profile"
            width={80}
            height={80}
            className="rounded-full m-auto mb-8"
          />
          
          <p className="text-primary-text text-2xl font-semibold mb-2">
            Jessica Randall
          </p>
          
          <p className="text-sm text-green font-semibold mb-8">
            London, United Kingdom
          </p>

          <p className="text-sm mb-6 text-primary-text">
            &quot;Frontend developer and avid reader.&quot;
          </p>

          <ButtonLinks />
        </main>
      </div>
    </>
  );
}
