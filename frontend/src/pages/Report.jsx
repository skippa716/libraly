import React from 'react'

export default function Report({ reportDate, setReportDate, loadDailyReport, reportRows }) {
  return (
    <section className="panel">
      <h2>Daily Borrowing Report</h2>
      <div className="form-row">
        <label>
          Date
          <input type="date" value={reportDate} onChange={(e) => setReportDate(e.target.value)} />
        </label>
        <button type="button" className="primary" onClick={loadDailyReport}>Refresh</button>
      </div>
      <table>
        <thead>
          <tr><th>ID</th><th>Member</th><th>Book</th><th>Borrowed</th><th>Due</th><th>Status</th></tr>
        </thead>
        <tbody>
          {reportRows.map((row) => (
            <tr key={row.borrowingid}>
              <td>{row.borrowingid}</td>
              <td>{row.firstname} {row.lastname}</td>
              <td>{row.bookTitle}</td>
              <td>{row.borrowdate}</td>
              <td>{row.duedate}</td>
              <td>{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
