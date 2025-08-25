"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DatePicker } from "./DatePicker";
import { Phone, Monitor } from "lucide-react";

import { DataTable } from "../app/add-bouty-programs/data-table";
import { AssetRow, assetColumns } from "../app/add-bouty-programs/columns"
import { Banknote } from "lucide-react";

interface ProgramFormDialogProps {
    onSubmit: (row: AssetRow[]) => void
  }

export default function ProgramFormDialog({ onSubmit  }: ProgramFormDialogProps) {
    const [startDate, setStartDate] = useState<Date | undefined>(new Date());
    const [rows, setRows] = useState<AssetRow[]>([]);
    const [assetType, setAssetType] = useState<"mobile" | "web" | undefined>();
    const [asset, setAsset] = useState<"mobile" | "web" | undefined>();
    const [assetId, setAssetId] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [bounty, setBounty] = useState<"eligible" | "ineligible" | undefined>();
    const [program, setProgramName] = useState<string>("");
    const [open, setOpen] = useState(false);

    const addRow = () => {
        debugger
        if (!assetType || !assetId || !description || !bounty) return;
        const exists = rows.some(row => row.assetId === assetId);
        if (exists) return; 
       setAsset(assetType);
       
       const newRow: AssetRow = {
        id: crypto.randomUUID(),
        assetType,
        asset,
        assetId,
        description,
        bounty,
        program,
        startDate,
      };
    
      setRows(prev => [...prev, newRow]);
      
        setAssetType(undefined);
        setAssetId("");
        setDescription("");
        setBounty(undefined);
      };

      const handleSubmit = () => {
        if (rows.length === 0) return
        onSubmit(rows)
      }

      const handleCancel = () => {
        setStartDate(new Date());
        setOpen(false);
      };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-purple-600 hover:bg-purple-700 text-white">Create Program</Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="mb-2">Create Program</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
         
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="programName" className="mb-2">Program Name *</Label>
              <Input value={program}  onChange={(e) => setProgramName(e.target.value)} id="programName" placeholder="" />
            </div>
            <div>
              <Label htmlFor="startDate" className="mb-2">Start Date *</Label>
              <DatePicker value={startDate} onChange={setStartDate} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="website" className="mb-2">Website</Label>
              <Input id="website" placeholder="Enter Your Website" />
            </div>
            <div>
              <Label htmlFor="twitter" className="mb-2">Twitter / X</Label>
              <Input id="twitter" placeholder="Enter @Username" />
            </div>
          </div>

       
          <div>
            <Label htmlFor="asset" className="mb-2">Asset you want to Test</Label>
            <Select
            value={assetType}
            onValueChange={(val: "mobile" | "web") => setAssetType(val)}
          
            >
                <SelectTrigger className="w-full">
                <SelectValue placeholder="Please Select" />
                </SelectTrigger>
                <SelectContent className="w-full">
                <SelectItem value="mobile" className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>Mobile App</span>
                </SelectItem>
                <SelectItem value="web" className="flex items-center space-x-2">
                    <Monitor className="w-4 h-4" />
                    <span>Web</span>
                </SelectItem>
                </SelectContent>
            </Select>
            </div>


          <div>
            <Label htmlFor="assetId" className="mb-2">Asset Identifier</Label>
            <Input value={assetId}  onChange={(e) => setAssetId(e.target.value)} id="assetId" placeholder="Write your asset Identifier" />
          </div>


          <div>
            <Label htmlFor="description" className="mb-2">Description</Label>
            <Input value={description}  onChange={(e) => setDescription(e.target.value)} id="description" placeholder="Description" />
          </div>

  
        <div className="flex items-end gap-2">
        <div className="flex-1">
            <Label htmlFor="bountyEligibility" className="mb-2">
                Bounty Eligibility
            </Label>
            <Select
                onValueChange={(val: "eligible" | "ineligible") => setBounty(val)}
                value={bounty}
            >
                <SelectTrigger className="w-full">
                <SelectValue placeholder="Please Select" />
                </SelectTrigger>
                <SelectContent className="w-full">
                <SelectItem value="eligible" className="flex items-center space-x-2 text-green-600">
                    <Banknote className="w-4 h-4" />
                    <span>ELIGIBLE</span>
                </SelectItem>
                <SelectItem value="ineligible" className="flex items-center space-x-2 text-red-600">
                    <Banknote className="w-4 h-4" />
                    <span>INELIGIBLE</span>
                </SelectItem>
                </SelectContent>
            </Select>
            </div>

            <div className="flex-shrink-0 mt-[24px]">
                <Button className=" bg-purple-600 hover:bg-purple-700 text-white" variant="outline" onClick={addRow}>
                Add
                </Button>
            </div>
        </div>
      
        <DataTable
            columns={assetColumns}
            data={rows}
            deleteRow={(index: number) =>
                setRows((prev) => prev.filter((_, i) => i !== index))
              }
        />

          <div className="mt-4 flex gap-2">
            <Button onClick={handleCancel}
              className="flex-1 text-purple-600 bg-transparent" variant="outline">
                Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1 bg-purple-600 hover:bg-purple-700 text-white" >
                Submit
            </Button>
            </div>

        </div>
      </DialogContent>
    </Dialog>
  );
}
