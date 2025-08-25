"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Phone, Monitor } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Trash } from "lucide-react";


export type AssetRow = {
  id: string
  assetType: "mobile" | "web"
  asset?: "mobile" | "web"
  assetId: string
  description: string
  bounty: "eligible" | "ineligible"
  program: string
  startDate?: Date
}


export type TableMeta = {
  deleteRow: (rowIndex: number) => void
}


export const assetColumns: ColumnDef<AssetRow, any>[] = [
  {
    accessorKey: "assetType",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue("assetType") as "mobile" | "web";
      return type === "mobile" ? (
        <Phone className="w-4 h-4" />
      ) : (
        <Monitor className="w-4 h-4" />
      );
    },
  },
  {
    accessorKey: "assetId",
    header: "Asset Identifier",
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "bounty",
    header: "Bounty",
    cell: ({ row }) => {
      const bounty = row.getValue("bounty") as "eligible" | "ineligible"
      return (
        <Badge
          variant="outline"
          className={bounty === "eligible" ? "text-green-600" : "text-red-600"}
        >
          {bounty === "eligible" ? "ELIGIBLE" : "INELIGIBLE"}
        </Badge>
      )
    },
  },
  {
    id: "actions",
    header: "",
    cell: ({ row, table }) => (
      <Button
        variant="ghost"
        size="icon"
        onClick={() =>
          (table.options.meta as { deleteRow: (i: number) => void })?.deleteRow(
            row.index
          )
        }
      >
        <Trash className="w-4 h-4" />
      </Button>
    ),
  },
]
