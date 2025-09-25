import React from 'react'
import { Outlet, NavLink } from 'react-router-dom'

export default function Root() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="font-semibold">AI Newsletter</h1>
          <nav className="space-x-4 text-sm">
            <NavLink to="/" className={({ isActive }) => isActive ? 'font-medium' : ''}>Home</NavLink>
          </nav>
        </div>
      </header>
      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
