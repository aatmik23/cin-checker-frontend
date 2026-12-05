import {useState} from "react";

import CinInput from "./components/CinInput";
import Results from "./components/Result";

export default function App() {

 const [result, setResult] = useState({
    valid: [],
    invalid: []
  });

  return (
 <main className="min-h-screen bg-gray-100">
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-center">

          {/* Left: input — full width on mobile, 400px on laptop, stays visible on scroll */}
          <div className="w-full shrink-0 lg:w-[400px] lg:sticky lg:top-25">
            <CinInput setResult={setResult} />
          </div>

          {/* Right: results — takes the remaining width */}
          <div className="w-full min-w-0 flex-1">
            <Results results={result} />
          </div>

        </div>
      </div>
    </main>
  )
}
