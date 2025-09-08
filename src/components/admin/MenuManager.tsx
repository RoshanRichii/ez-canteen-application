
"use client";

import { useState } from "react";
import { useCanteen } from "@/providers/CanteenProvider";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MenuItemForm } from "./MenuItemForm";
import type { MenuItem } from "@/lib/data";

export function MenuManager() {
  const { menuItems, deleteMenuItem, adminRole } = useCanteen();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const handleAddNew = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const northMenu = menuItems.filter((item) => item.canteen === "north");
  const southMenu = menuItems.filter((item) => item.canteen === "south");

  const canManageNorth = adminRole === 'ultimate' || adminRole === 'north';
  const canManageSouth = adminRole === 'ultimate' || adminRole === 'south';

  const getDefaultTab = () => {
    if (adminRole === 'north') return 'north';
    if (adminRole === 'south') return 'south';
    return 'north';
  }

  return (
    <>
      <Tabs defaultValue={getDefaultTab()}>
        <div className="flex items-center justify-between mb-4">
           {adminRole === 'ultimate' && (
            <TabsList>
              <TabsTrigger value="north">North Canteen</TabsTrigger>
              <TabsTrigger value="south">South Canteen</TabsTrigger>
            </TabsList>
          )}
          <Button onClick={handleAddNew} className={adminRole === 'ultimate' ? '' : 'ml-auto'}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Item
          </Button>
        </div>
        {canManageNorth && (
          <TabsContent value="north">
            <MenuTable
              items={northMenu}
              onEdit={handleEdit}
              onDelete={deleteMenuItem}
            />
          </TabsContent>
        )}
        {canManageSouth && (
          <TabsContent value="south">
            <MenuTable
              items={southMenu}
              onEdit={handleEdit}
              onDelete={deleteMenuItem}
            />
          </TabsContent>
        )}
      </Tabs>
      <MenuItemForm
        isOpen={isFormOpen}
        setIsOpen={setIsFormOpen}
        item={editingItem}
      />
    </>
  );
}

function MenuTable({
  items,
  onEdit,
  onDelete,
}: {
  items: MenuItem[];
  onEdit: (item: MenuItem) => void;
  onDelete: (id: number) => void;
}) {
  if (items.length === 0) {
    return (
      <p className="text-muted-foreground text-center py-4">
        No menu items for this canteen yet.
      </p>
    );
  }
  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead className="hidden md:table-cell">Description</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell>₹{item.price.toFixed(2)}</TableCell>
              <TableCell className="hidden md:table-cell max-w-xs truncate">
                {item.description}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEdit(item)}>
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive"
                      onClick={() => onDelete(item.id)}
                    >
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
