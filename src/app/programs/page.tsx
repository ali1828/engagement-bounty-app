
import { DataTable } from "./data-table"
import { columns, User } from "./columns"

const data: User[] = [
  { id: "1", role: "abc", name: "Ali", email: "ali@example.com" },
  { id: "2", role: "abc", name: "Sara", email: "sara@example.com" },
  { id: "3", role: "abc", name: "John", email: "john@example.com" },
]

export default function Page() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Users</h1>
      <DataTable columns={columns} data={data} />
    </div>
  )
}
