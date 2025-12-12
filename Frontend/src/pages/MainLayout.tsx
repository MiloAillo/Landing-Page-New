import type { JSX } from "react"
import { Outlet } from "react-router-dom"

export function MainLayout(): JSX.Element {
    return (
        <div className="font-[Inter]">
            <Outlet />
        </div>
    )
}