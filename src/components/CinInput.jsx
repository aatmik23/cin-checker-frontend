
import { useState } from "react";
import axios from "axios";

function CinInput({ setResult }) {
    const stateCodes = {
        AN: "Andaman and Nicobar Islands",
        AP: "Andhra Pradesh",
        AR: "Arunachal Pradesh",
        AS: "Assam",
        BR: "Bihar",
        CH: "Chandigarh",
        CG: "Chhattisgarh",
        DD: "Daman and Diu",
        DL: "Delhi",
        GA: "Goa",
        GJ: "Gujarat",
        HR: "Haryana",
        HP: "Himachal Pradesh",
        JK: "Jammu and Kashmir",
        JH: "Jharkhand",
        KA: "Karnataka",
        KL: "Kerala",
        LA: "Ladakh",
        LD: "Lakshadweep",
        MH: "Maharashtra",
        ML: "Meghalaya",
        MN: "Manipur",
        MP: "Madhya Pradesh",
        MZ: "Mizoram",
        NL: "Nagaland",
        OD: "Odisha",
        PB: "Punjab",
        PY: "Puducherry",
        RJ: "Rajasthan",
        SK: "Sikkim",
        TN: "Tamil Nadu",
        TR: "Tripura",
        TS: "Telangana",
        UK: "Uttarakhand",
        UP: "Uttar Pradesh",
        WB: "West Bengal"
    };

    const companyTypes = {
        PLC: "Public Limited Company",
        PTC: "Private Limited Company",
        OPC: "One Person Company",
        GOI: "Government of India Company",
        SGC: "State Government Company",
        NPL: "Section 8 / Not-for-profit Company",
        FLC: "Foreign Public Company",
        FTC: "Foreign Private Company"
    };



    const [message, setMessage] = useState("");
    const [numbers, setNumbers] = useState([]);


    const handleSubmit = (e) => {
        e.preventDefault();

        const inputArray = message
            .split("\n")
            .map((item) => item.trim().toUpperCase())
            .filter((item) => item !== "");

        const results = {
            valid: [],
            invalid: []
        };

        inputArray.forEach((item) => {
            // CIN detection
            if (item.length === 21) {
                const result = parseCIN(item);

                if (result.valid) {
                    results.valid.push({
                        cinNumber: item,
                        type: "Company",
                        listedStatus: result.listingStatus,
                        state: result.state,
                        incorporationYear: result.incorporationYear,
                        companyType: result.companyType,
                        industryCode: result.industryCode,
                        registrationNumber: result.registrationNumber
                    });
                } else {
                    results.invalid.push({
                        number: item,
                        type: "CIN",
                        error: result.error
                    });
                }
            }

            // LLPIN detection
            else if (item.length === 8) {
                results.valid.push({
                    llpinNumber: item,
                    type: "LLP"
                });
            }

            // Invalid input
            else {
                results.invalid.push({
                    number: item,
                    type: "Unknown",
                    error: "Invalid CIN/LLPIN length"
                });
            }
        });

        console.log("CSV-style results:", results);
        setResult(results);
    };

    function parseCIN(cin) {
        cin = cin.trim().toUpperCase();

        // Check length
        if (cin.length !== 21) {
            return {
                valid: false,
                error: "CIN must contain exactly 21 characters"
            };
        }

        // Check structure
        const cinRegex = /^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/;

        const match = cin.match(cinRegex);

        if (!match) {
            return {
                valid: false,
                error: "Invalid CIN structure"
            };
        }

        // Extract CIN sections
        const [
            ,
            listingCode,
            industryCode,
            stateCode,
            year,
            companyCode,
            registrationNumber
        ] = match;

        // Validate state
        if (!stateCodes[stateCode]) {
            return {
                valid: false,
                error: `Unknown state code: ${stateCode}`
            };
        }

        // Validate company classification
        if (!companyTypes[companyCode]) {
            return {
                valid: false,
                error: `Unknown company type: ${companyCode}`
            };
        }

        // Final decoded object
        return {
            valid: true,
            identifierType: "Company",
            listingStatus:
                listingCode === "L" ? "Listed" : "Unlisted",
            industryCode,
            state: stateCodes[stateCode],
            incorporationYear: Number(year),
            companyType: companyTypes[companyCode],
            registrationNumber
        };
    }


    return (
        <div className="w-full bg-white p-5 sm:p-8 rounded-2xl shadow border">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
        CIN / LLPIN Validator
      </h1>

      <p className="text-sm sm:text-base text-gray-500 mb-6">
        Enter CINs or LLPINs, one per line.
      </p>

      <form onSubmit={handleSubmit}>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={"L17110MH1973PLC019786\nAAA-1234"}
          rows={8}
          className="w-full p-4 border border-gray-300 rounded-xl
            focus:outline-none focus:ring-2 focus:ring-blue-500
            resize-none text-gray-700 text-sm sm:text-base"
        />

        <button
          type="submit"
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700
            text-white font-semibold py-3 rounded-xl transition"
        >
          Validate Numbers
        </button>
      </form>

      {numbers.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-3 text-gray-800">
            Input Numbers ({numbers.length})
          </h2>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {numbers.map((number, index) => (
              <div
                key={index}
                className="p-3 bg-gray-50 border rounded-lg text-gray-700 text-sm break-all"
              >
                {number}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
    );
}

export default CinInput;
