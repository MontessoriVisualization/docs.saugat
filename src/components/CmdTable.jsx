// A two-column reference table: the first column is rendered as inline
// `code`, the second as plain description text. `rows` is [command, desc][].
// Command strings can contain angle brackets safely (they're plain JS
// strings, not JSX), which keeps placeholders like <file|folder> intact.
export default function CmdTable({ rows, cols = ['Command', 'Description'] }) {
  return (
    <table>
      <thead>
        <tr>
          {cols.map((c) => (
            <th key={c}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td>
              <code>{r[0]}</code>
            </td>
            <td>{r[1]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
