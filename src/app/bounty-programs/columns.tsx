"use client"

import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"


export type Program = {
  id: string
  assetType: "mobile" | "web"
  asset?: "mobile" | "web"
  assetId: string
  description: string
  bounty: "eligible" | "ineligible"
  program: string
  startDate?: Date
}


export const columns: ColumnDef<Program>[] = [
  {
    accessorKey: "program",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center font-semibold"
      >
        Program{" "}
        {column.getIsSorted() === "asc"
          ? "↑"
          : column.getIsSorted() === "desc"
          ? "↓"
          : ""}
      </button>
    ),
    cell: ({ row }) => (
      <Link href="#" className="text-purple-600 hover:underline">
        {row.getValue("program")}
      </Link>
    ),
  },
  {
    accessorKey: "startDate",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center font-semibold"
      >
        Start Date{" "}
        {column.getIsSorted() === "asc"
          ? "↑"
          : column.getIsSorted() === "desc"
          ? "↓"
          : ""}
      </button>
    ),
  },
  {
    accessorKey: "asset",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center font-semibold"
      >
        Asset Identifier{" "}
        {column.getIsSorted() === "asc"
          ? "↑"
          : column.getIsSorted() === "desc"
          ? "↓"
          : ""}
      </button>
    ),
    cell: ({ row }) => (
      <Link href="#" className="text-purple-600 hover:underline">
        {row.getValue("asset")}
      </Link>
    ),
  },
  {
    accessorKey: "description",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center font-semibold"
      >
        Description{" "}
        {column.getIsSorted() === "asc"
          ? "↑"
          : column.getIsSorted() === "desc"
          ? "↓"
          : ""}
      </button>
    ),
  },
  {
    accessorKey: "bounty",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center font-semibold"
      >
        Bounty Eligibility{" "}
        {column.getIsSorted() === "asc"
          ? "↑"
          : column.getIsSorted() === "desc"
          ? "↓"
          : ""}
      </button>
    ),
    cell: ({ row }) => {
      const bounty = row.getValue("bounty") as string
      return (
        <Badge
          variant="outline"
          className={bounty === "Eligible" ? "text-green-600" : "text-red-600"}
        >
          {bounty}
        </Badge>
      )
    },
  },
  {
    id: "actions",
    header: "",
    cell: () => (
      <Button variant="ghost" size="icon">
        <MoreVertical className="h-4 w-4" />
      </Button>
    ),
  },
]
