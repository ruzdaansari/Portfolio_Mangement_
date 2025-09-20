
import * as XLSX from "xlsx";
import { useEffect, useState } from "react";
import EquityChart from "./EquityChart";
import MonthlyReturnsTable from "./MonthlyReturnsTable";
import '../css/Portfolio.css';

export default function Portfolio() {
  const [curveDataAll, setCurveDataAll] = useState([]);
  const [curveData, setCurveData] = useState([]);
  const [monthlyReturns, setMonthlyReturns] = useState({});
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");


  useEffect(() => {
      window.scrollTo(0, 0);
      }, []);
  
  // Converts DD-MM-YYYY to YYYY-MM-DD for consistent date
  function parseDDMMYYYY(str) {
    if (typeof str === "string") {
      const parts = str.split("-");
      if (parts.length === 3) {
        const [d, m, y] = parts.map((p) => parseInt(p, 10));
        const mm = String(m).padStart(2, "0");
        const dd = String(d).padStart(2, "0");
        return `${y}-${mm}-${dd}`;
      }
    }
    return "";
  }

  //  DATA FETCHING 
useEffect(() => {
  fetch("/React-Assignment-Historical-NAV-Report.xlsx")
    .then((res) => res.arrayBuffer())
    .then((data) => {
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const raw = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      // Find header row contains which "NAV Date" and "NAV Rs"
      const headerRowIdx = raw.findIndex(
        (row) =>
          Array.isArray(row) &&
          row.includes("NAV Date") &&
          (row.includes("NAV (Rs)") || row.includes("NAV Rs"))
      );
      const headerRow = raw[headerRowIdx];
      const dateIdx = headerRow.findIndex((cell) => cell === "NAV Date");
      const navIdx = headerRow.findIndex((cell) => cell === "NAV (Rs)");

      // Filtering NAV rows
      const navRows = raw
        .slice(headerRowIdx + 1)
        .filter(
          (row) =>
            row[dateIdx] && row[navIdx] && !isNaN(parseFloat(row[navIdx]))
        );

        // Sort date in ascending order
      let navData = navRows
        .map((row) => {
          const dt = parseDDMMYYYY(row[dateIdx]);
          return {
            date: dt,
            nav: parseFloat(row[navIdx]),
          };
        })
        .filter((d) => d.date && !isNaN(d.nav));

      navData = navData.sort((a, b) => a.date.localeCompare(b.date));

      let startDate = "";
      let endDate = "";

      if (navData.length > 0) {
        startDate = "2023-01-01"; // Default fixed start date
        const endDateCandidate = navData[navData.length - 1].date;

        // Pick last available date from 2024
        const last2024 = [...navData].reverse().find((d) =>
          d.date.startsWith("2024")
        );
        endDate = last2024 ? last2024.date : endDateCandidate;

        setFromDate(startDate);
        setToDate(endDate);
      }

      // Monthly Returns Calculation
      const monthly = {};
      let monthStartNav = navData[0].nav;
      let currentMonth = navData[0].date.slice(0, 7);

      for (let i = 1; i < navData.length; i++) {
        const curr = navData[i];
        const currMonth = curr.date.slice(0, 7);

        // When month changes, it calculate return
        if (currMonth !== currentMonth) {
          const ret = (
            (navData[i - 1].nav / monthStartNav - 1) *
            100
          ).toFixed(2);
          const [year, month] = currentMonth.split("-");
          if (!monthly[year]) monthly[year] = {};
          monthly[year][month] = ret + "%";

          currentMonth = currMonth;
          monthStartNav = curr.nav;
        }
      }
      setMonthlyReturns(monthly);

      //  Equity Curve and Drawdown
      let peak = -Infinity;
      const equity_curve = navData.map((item) => {
        peak = Math.max(peak, item.nav);
        return {
          date: item.date,
          nav: item.nav,
          drawdown: ((item.nav - peak) / peak) * 100,
        };
      });

      setCurveDataAll(equity_curve);

      // Set initial curve
      if (startDate && endDate) {
        setCurveData(
          equity_curve.filter((d) => d.date >= startDate && d.date <= endDate)
        );
      }
    });
}, []);

//  Date Change Handlers
  function handleFromDateChange(e) {
    const newFromDate = e.target.value;
    setFromDate(newFromDate);
    if (newFromDate && toDate) {
      setCurveData(
        curveDataAll.filter((d) => d.date >= newFromDate && d.date <= toDate)
      );
    }
  }

  function handleToDateChange(e) {
    const newToDate = e.target.value;
    setToDate(newToDate);
    if (fromDate && newToDate) {
      setCurveData(
        curveDataAll.filter((d) => d.date >= fromDate && d.date <= newToDate)
      );
    }
  }

  // Filter Monthly Returns according to Date Range
  function filterMonthlyReturns(monthly, from, to) {
  if (!from || !to) return monthly;

  const fromYearMonth = from.slice(0, 7); 
  const toYearMonth = to.slice(0, 7);

  const filtered = {};
  for (const year of Object.keys(monthly)) {
    for (const month of Object.keys(monthly[year])) {
      const ym = `${year}-${month}`;
      if (ym >= fromYearMonth && ym <= toYearMonth) {
        if (!filtered[year]) filtered[year] = {};
        filtered[year][month] = monthly[year][month];
      }
    }
  }
  return filtered;
}

const filteredMonthlyReturns = filterMonthlyReturns(
  monthlyReturns,
  fromDate,
  toDate
);

  return (
    <div className="portfolio-container">
      <MonthlyReturnsTable data={filteredMonthlyReturns} />

      <h2>Equity Curve</h2>
      <div className="equity-curve-header">
        <div className="daterange-picker">
          From date{" "}
          <input
            type="date"
            value={fromDate}
            min={curveDataAll.length ? curveDataAll[0].date : ""}
            max={toDate || ""}
            onChange={handleFromDateChange}
          />
          To date{" "}
          <input
            type="date"
            value={toDate}
            min={fromDate || ""}
            max={
              curveDataAll.length
                ? curveDataAll[curveDataAll.length - 1].date
                : ""
            }
            onChange={handleToDateChange}
          />
        </div>
      </div>
      <EquityChart data={curveData} />
    </div>
  );
}




