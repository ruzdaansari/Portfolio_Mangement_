import React from "react";
import '../css/MonthlyReturnsTable.css'



export default function MonthlyReturnsTable({ data }) {
  const monthList = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];


  function getCellClass(value) {
    if (!value || value === "-") return "";
    const num = parseFloat(value);
    if (isNaN(num)) return "";
    return num >= 0 ? "positive" : "negative";
  }

  return (
    <div className="monthly-returns">
      <h2>Month on Month Returns</h2>
  <table className="returns-table">
    <thead>
      <tr>
        <th>Year</th>
        {monthList.map(month => (
          <th key={month}>{month}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {Object.keys(data).sort().map(year => (
        <tr key={year}>
          <td className="year-col">{year}</td>
          {monthList.map((monthShort, idx) => {
            const monthNum = (idx+1).toString().padStart(2,'0');
            return (
              <td key={monthNum} className={getCellClass(data[year]?.[monthNum])}>
                {data[year]?.[monthNum] || "-"}
              </td>
            )
          })}
        </tr>
      ))}
    </tbody>
  </table>
  </div>
);
}

