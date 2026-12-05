
function Results({ results }) {
  if (!results) return null;

  return (
     <div className="w-full space-y-6 sm:space-y-8">
      {/* Valid Records */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Valid Records</h2>

          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
            {results.valid.length} Valid
          </span>
        </div>

        <div className="overflow-x-auto bg-white rounded-xl shadow border">
          <table className="w-full min-w-[760px] text-xs sm:text-sm text-left">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-3 sm:p-4">CIN / LLPIN</th>
                <th className="p-3 sm:p-4">Type</th>
                <th className="p-3 sm:p-4">Listing Status</th>
                <th className="p-3 sm:p-4">State</th>
                <th className="p-3 sm:p-4">Year</th>
                <th className="p-3 sm:p-4">Company Type</th>
                <th className="p-3 sm:p-4">Industry Code</th>
                <th className="p-3 sm:p-4">Registration No.</th>
              </tr>
            </thead>

            <tbody>
              {results.valid.map((item, index) => (
                <tr key={index} className="border-t hover:bg-gray-50">
                  <td className="p-3 sm:p-4 font-medium text-gray-800 whitespace-nowrap">
                    {item.cinNumber || item.llpinNumber}
                  </td>

                  <td className="p-3 sm:p-4">{item.type}</td>

                  <td className="p-3 sm:p-4">{item.listedStatus || "N/A"}</td>

                  <td className="p-3 sm:p-4">{item.state || "N/A"}</td>

                  <td className="p-3 sm:p-4">{item.incorporationYear || "N/A"}</td>

                  <td className="p-3 sm:p-4">{item.companyType || "N/A"}</td>

                  <td className="p-3 sm:p-4">{item.industryCode || "N/A"}</td>

                  <td className="p-3 sm:p-4">{item.registrationNumber || "N/A"}</td>
                </tr>
              ))}

              {results.valid.length === 0 && (
                <tr>
                  <td colSpan="8" className="p-6 text-center text-gray-500">
                    No valid records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Invalid Records */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">Invalid Records</h2>

          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
            {results.invalid.length} Invalid
          </span>
        </div>

        <div className="overflow-x-auto bg-white rounded-xl shadow border">
          <table className="w-full min-w-[520px] text-xs sm:text-sm text-left">
            <thead className="bg-red-50 text-gray-600">
              <tr>
                <th className="p-3 sm:p-4">Input Number</th>
                <th className="p-3 sm:p-4">Type</th>
                <th className="p-3 sm:p-4">Error</th>
              </tr>
            </thead>

            <tbody>
              {results.invalid.map((item, index) => (
                <tr key={index} className="border-t hover:bg-red-50">
                  <td className="p-3 sm:p-4 font-medium text-gray-800 break-all">
                    {item.number}
                  </td>

                  <td className="p-3 sm:p-4">{item.type}</td>

                  <td className="p-3 sm:p-4 text-red-600">{item.error}</td>
                </tr>
              ))}

              {results.invalid.length === 0 && (
                <tr>
                  <td colSpan="3" className="p-6 text-center text-gray-500">
                    No invalid records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="text-xs sm:text-sm text-gray-500">
        A valid format only proves the number is well formed. It does not prove
        the company exists or is active — check the live record on MCA master
        data (mca.gov.in).
      </p>
    </div>
  );
}

export default Results;
