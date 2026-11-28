import { RESULTS_ROWS } from '../lib/data';

export default function ResultsTable({ limit, hideSource }) {
  const rows = typeof limit === 'number' ? RESULTS_ROWS.slice(0, limit) : RESULTS_ROWS;
  return (
    <>
      <div className="results-callout">৯টি পরীক্ষায় ৯ বারই ১০০% পাস</div>
      <div className="table-wrap">
        <table className="results-table">
          <thead>
            <tr>
              <th>সাল</th>
              <th>পরীক্ষা</th>
              <th>পরীক্ষার্থী</th>
              <th>A+</th>
              <th>পাসের হার</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={`${r.year}-${r.exam}-${i}`}>
                <td>{r.year}</td>
                <td>{r.exam}</td>
                <td className="num">{r.candidates}</td>
                <td className="aplus">{r.aplus}</td>
                <td>
                  <span className="rate-pill">{r.rate}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="table-hint">টেবিলটি পুরো দেখতে ডানে স্ক্রল করুন →</p>
      {!hideSource && <p className="source">তথ্যসূত্র: বিদ্যালয়ের প্রসপেক্টাস</p>}
    </>
  );
}
