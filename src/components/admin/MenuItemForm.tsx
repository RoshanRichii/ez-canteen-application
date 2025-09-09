
"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCanteen } from "@/providers/CanteenProvider";
import { useEffect, useState } from "react";
import type { MenuItem } from "@/lib/data";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

export function MenuItemForm({
  isOpen,
  setIsOpen,
  item,
}: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  item: MenuItem | null;
}) {
  const { addMenuItem, updateMenuItem, adminRole } = useCanteen();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [canteen, setCanteen] = useState<"north" | "south">("north");

  useEffect(() => {
    const defaultCanteen = adminRole === 'south' ? 'south' : 'north';
    if (item) {
      setName(item.name);
      setPrice(item.price.toString());
      setDescription(item.description);
      setImage(item.image);
      setCanteen(item.canteen);
    } else {
      setName("");
      setPrice("");
      setDescription("");
      setImage("");
      setCanteen(defaultCanteen);
    }
  }, [item, isOpen, adminRole]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const menuItemData = {
      name,
      price: parseFloat(price),
      description,
      image,
      canteen,
    };

    if (item) {
      updateMenuItem({ ...menuItemData, id: item.id });
    } else {
      addMenuItem(menuItemData);
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">
            {item ? "Edit" : "Add"} Menu Item
          </DialogTitle>
          <DialogDescription>
            {item
              ? "Update the details for this menu item."
              : "Fill in the details for the new menu item."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="price" className="text-right">
                Price
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">
                Description
              </Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="image" className="text-right">
                Image URL
              </Label>
              <Input
                id="image"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="col-span-3"
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>
             {adminRole === 'ultimate' && (
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Canteen</Label>
                <RadioGroup
                  value={canteen}
                  onValueChange={(value: "north" | "south") => setCanteen(value)}
                  className="col-span-3 flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="north" id="r-north" />
                    <Label htmlFor="r-north">North</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="south" id="r-south" />
                    <Label htmlFor="r-south">South</Label>
                  </div>
                </RadioGroup>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button type="submit">{item ? "Save Changes" : "Create Item"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
