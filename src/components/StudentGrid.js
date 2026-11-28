import { asset } from '../lib/data';

export function StudentCard({ student }) {
  return (
    <article className="card">
      <div className="photo">
        <img
          src={asset(`/assets/students/${student.file}`)}
          alt={`${student.name} — ${student.detail}`}
          loading="lazy"
        />
      </div>
      <h3>{student.name}</h3>
      <p>{student.detail}</p>
    </article>
  );
}

export function StudentGrid({ students }) {
  return (
    <div className="grid">
      {students.map((s) => (
        <StudentCard key={s.file} student={s} />
      ))}
    </div>
  );
}
