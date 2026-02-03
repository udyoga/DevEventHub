import Link from "next/link"

const Users = () => {
  return (
    <main>
      <div>Users</div>
      <ul>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/dashboard/users/1">User 1 Details</Link></li>
        <li><Link href="/dashboard/users/2">User 2 Details</Link></li>
      </ul>
    </main>
  )
}

export default Users