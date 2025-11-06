import { useState } from "react";
import { motion } from "motion/react";
import { Clock, Calendar, MapPin, GalleryHorizontal, Users, LogOut, Menu, Plus, CheckCircle, XCircle, Loader2, Edit, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { LucidLogo } from "../components/LucidLogo";
import { Sheet, SheetContent, SheetTrigger } from "../components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from "../components/ui/alert-dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

interface DataRow {
  id: number;
  cols: string[];
  status: 'success' | 'pending' | 'error' | 'active';
}

const navItems = [
  { id: "events", label: "Eventos", icon: Calendar },
  { id: "reservations", label: "Reservas", icon: Clock },
  { id: "locations", label: "Ubicaciones", icon: MapPin },
  { id: "gallery", label: "Galería", icon: GalleryHorizontal },
  { id: "users", label: "Usuarios", icon: Users },
];

interface AdminDashboardProps {
  onLogout: () => void;
}

const StatusIcon = ({ status }: { status: 'success' | 'pending' | 'error' | 'active' }) => {
  if (status === 'success' || status === 'active') {
    return <CheckCircle size={16} className="text-emerald-400" />;
  }
  if (status === 'pending') {
    return <Loader2 size={16} className="text-yellow-500 animate-spin" />;
  }
  if (status === 'error') {
    return <XCircle size={16} className="text-red-500" />;
  }
  return null;
};

function CrudPlaceholder({ title, model, statusColumn }: { title: string, model: string[], statusColumn: string }) {
  const sampleData: DataRow[] = [
    { id: 1, cols: ["Neon Nights", "DJ Pulse", "25 Oct 2025", "30€", "House"], status: 'success' },
    { id: 2, cols: ["Euforia", "DJ Luna", "26 Oct 2025", "35€", "Trance"], status: 'pending' },
    { id: 3, cols: ["Sueños de Medianoche", "DJ Zenith", "01 Nov 2025", "30€", "Deep House"], status: 'error' },
    { id: 4, cols: ["Bunker Rave", "DJ K", "08 Nov 2025", "40€", "Techno"], status: 'success' },
    { id: 5, cols: ["The After", "DJ C", "09 Nov 2025", "20€", "Minimal"], status: 'active' },
  ];

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<DataRow | null>(null);
  const [deletingItem, setDeletingItem] = useState<DataRow | null>(null);

  const handleNew = () => {
    setEditingItem(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (item: DataRow) => {
    setEditingItem(item); 
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (item: DataRow) => {
    setDeletingItem(item);
    setIsAlertOpen(true);
  };

  const handleConfirmDelete = () => {
    console.log("Eliminando elemento:", deletingItem?.id);
    setDeletingItem(null);
    setIsAlertOpen(false);
  };
  
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(editingItem ? "Editando elemento" : "Creando nuevo elemento");
    setIsDialogOpen(false);
  };
  
  const minTableWidth = statusColumn 
    ? `${(model.length + 1) * 120 + 100}px` 
    : `${model.length * 150 + 100}px`;

  return (
    <>
      <Card className="bg-zinc-900/80 border-emerald-400/20 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-zinc-900">
          <div className="space-y-1 mb-4 sm:mb-0">
            <CardTitle 
              className="text-2xl tracking-wide uppercase text-emerald-300" 
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {title}
            </CardTitle>
            <CardDescription className="text-emerald-300/60 text-sm">
              Gestión y edición de todos los registros de {title.toLowerCase()}.
            </CardDescription>
          </div>
          <Button
            variant="default"
            onClick={handleNew}
            className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-100 uppercase tracking-wider text-sm py-2 px-4 shadow-md shadow-emerald-500/20 transition-all"
          >
            <Plus size={16} className="mr-2" />
            Nuevo
          </Button>
        </CardHeader>
        
        <CardContent className="p-0">
          <div className="overflow-x-auto w-full">
            <Table style={{ minWidth: minTableWidth }}>
              <TableHeader className="sticky top-0 bg-zinc-900/80">
                <TableRow className="border-b border-emerald-400/30">
                  {model.map((head) => (
                    <TableHead 
                      key={head} 
                      className="text-emerald-100 uppercase tracking-wide text-sm p-4 whitespace-nowrap font-semibold"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {head}
                    </TableHead>
                  ))}
                  {statusColumn && (
                    <TableHead 
                      className="text-emerald-100 uppercase tracking-wide text-sm p-4 whitespace-nowrap w-32 font-semibold"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {statusColumn}
                    </TableHead>
                  )}
                  <TableHead className="text-right text-emerald-100 uppercase tracking-wide text-sm p-4 whitespace-nowrap w-40 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Acciones
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleData.map((data, itemIndex) => (
                  <TableRow 
                    key={data.id} 
                    className="text-emerald-300/80 transition-colors border-b border-zinc-800/50 hover:bg-zinc-800/90 last:border-b-0"
                  >
                    {data.cols.map((col, colIndex) => (
                      <TableCell key={colIndex} className="p-4 whitespace-nowrap text-sm">
                        {col}
                      </TableCell>
                    ))}

                    {statusColumn && (
                      <TableCell className="p-4 whitespace-nowrap w-32">
                        <div className="flex items-center gap-2">
                          <StatusIcon status={data.status as 'success' | 'pending' | 'error' | 'active'} />
                          <span className="capitalize text-sm text-emerald-200">
                            {data.status}
                          </span>
                        </div>
                      </TableCell>
                    )}

                    <TableCell className="text-right p-4 whitespace-nowrap w-40">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleEdit(data)}
                        className="text-emerald-400 hover:bg-emerald-400/20 mr-2 p-2 h-auto rounded-full"
                      >
                        <Edit size={16} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleDeleteClick(data)}
                        className="text-red-400 hover:bg-red-900/20 p-2 h-auto rounded-full"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-zinc-900 border-emerald-400/30 text-emerald-300 max-w-lg">
          <DialogHeader>
            <DialogTitle 
              className="text-2xl tracking-wide uppercase text-emerald-300"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {editingItem ? `Editar ${title.slice(0, -1)}` : `Añadir Nuevo ${title.slice(0, -1)}`}
            </DialogTitle>
            <DialogDescription className="text-emerald-300/70 text-sm mt-1">
              Completa los campos para {editingItem ? 'actualizar' : 'crear'} el registro.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 pt-4">
            {model.map((field, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`input-${field}`} className="text-emerald-300/80 tracking-wide">{field}</Label>
                <Input
                  id={`input-${field}`}
                  placeholder={field}
                  required
                  defaultValue={editingItem ? editingItem.cols[index] : ''}
                  className="bg-zinc-800 border-emerald-400/30 text-emerald-100 placeholder:text-emerald-300/50 focus-visible:border-emerald-400/60 focus-visible:ring-emerald-400/20"
                />
              </div>
            ))}
            <Button
              type="submit"
              className="w-full bg-emerald-400/20 hover:bg-emerald-400/30 border border-emerald-400/50 text-emerald-100 tracking-wider uppercase mt-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {editingItem ? "Guardar Cambios" : "Crear Registro"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent className="bg-zinc-900 border-red-400/30 text-emerald-300">
          <AlertDialogHeader>
            <AlertDialogTitle 
              className="text-2xl tracking-wide uppercase text-red-400"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Confirmar Eliminación
            </AlertDialogTitle>
            <AlertDialogDescription className="text-emerald-300/70">
              ¿Estás seguro de que deseas eliminar el registro **{deletingItem?.id}**? Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-end space-x-3 pt-4">
            <AlertDialogCancel asChild>
              <Button 
                variant="outline" 
                className="bg-zinc-800 border-emerald-400/30 text-emerald-300 hover:bg-zinc-700"
              >
                Cancelar
              </Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button 
                variant="destructive" 
                onClick={handleConfirmDelete}
                className="bg-red-500/20 border border-red-400/50 text-red-300 hover:bg-red-500/30"
              >
                Eliminar
              </Button>
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}


export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeSection, setActiveSection] = useState("events");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  const getActiveTitle = () => navItems.find(item => item.id === activeSection)?.label || "Dashboard";

  const NavContent = () => (
    <nav className="flex flex-col space-y-2 p-4 pt-10 h-full">
      <div className="mb-10 px-1">
          <div style={{ transform: 'scale(0.7)', transformOrigin: 'top left', width: 'calc(100% / 0.7)' }}>
              <LucidLogo />
          </div>
      </div>
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => handleSectionChange(item.id)}
          className={`w-full flex items-center gap-4 px-3 py-3 rounded-lg transition-colors border-l-4 ${
            activeSection === item.id
              ? "bg-emerald-500/10 border-emerald-400 text-emerald-100 font-semibold shadow-md shadow-emerald-400/10"
              : "border-transparent text-emerald-300/70 hover:bg-zinc-800 hover:text-emerald-300"
          }`}
        >
          <item.icon size={18} className="flex-shrink-0" />
          <span className="text-sm tracking-wide" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{item.label}</span>
        </button>
      ))}
      <div className="mt-auto pt-6 border-t border-emerald-400/10">
        <Button
          variant="default"
          onClick={onLogout}
          className="w-full bg-zinc-800 text-red-400 hover:bg-zinc-700/80 hover:text-red-300 border border-transparent hover:border-red-400/30 transition-colors"
        >
          <LogOut size={16} className="mr-2" />
          Cerrar Sesión
        </Button>
      </div>
    </nav>
  );

  const Toolbar = () => (
    <header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-emerald-400/10 shadow-lg shadow-black/30">
      <div className="max-w-full mx-auto px-6 h-20 flex items-center justify-between">
        
        <div className="flex items-center gap-6">
          <div style={{ transform: 'scale(0.75)', transformOrigin: 'left' }}>
              <LucidLogo />
          </div>

          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => handleSectionChange(item.id)}
                className={`py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? "bg-emerald-500/10 text-emerald-300 border border-emerald-400/30 shadow-md shadow-emerald-400/10"
                    : "text-emerald-300/70 hover:bg-zinc-800 hover:text-emerald-300 border border-transparent"
                }`}
              >
                <item.icon size={16} className="mr-2" />
                {item.label}
              </Button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-emerald-300/70 text-sm tracking-wide">
            {new Date().toLocaleDateString('es-ES', { dateStyle: 'medium' })}
          </span>
          <Button 
            variant="default"
            onClick={onLogout}
            className="hidden sm:flex bg-zinc-800 text-red-400 hover:bg-zinc-700/80 hover:text-red-300 border border-transparent hover:border-red-400/30 transition-colors"
          >
            <LogOut size={16} />
          </Button>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-emerald-300">
                <Menu size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 bg-zinc-950 border-r border-emerald-400/10 p-0">
              <NavContent />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "events":
        return <CrudPlaceholder 
          title="Eventos Próximos" 
          model={["Título", "DJ", "Fecha", "Precio", "Género"]} 
          statusColumn="Estatus"
        />;
      case "reservations":
        return <CrudPlaceholder 
          title="Reservas VIP" 
          model={["Cliente", "Sede", "Fecha", "Hora", "Personas"]} 
          statusColumn="Estado"
        />;
      case "locations":
        return <CrudPlaceholder 
          title="Sedes" 
          model={["Nombre", "Ciudad", "Dirección", "Horario", "ID"]} 
          statusColumn=""
        />;
      case "gallery":
        return <CrudPlaceholder 
          title="Galería de Imágenes" 
          model={["Título", "URL/ID", "Descripción", "Ubicación", "Tipo"]} 
          statusColumn=""
        />;
      case "users":
        return <CrudPlaceholder 
          title="Usuarios" 
          model={["Nombre", "Email", "Rol", "Registro", "Último Acceso"]} 
          statusColumn="Activo"
        />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950">
      <Toolbar />
      <main className="flex-1 overflow-y-auto">
        <motion.div
          className="p-6 md:p-10 lg:p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <h1 
            className="md:block text-3xl tracking-[0.1em] uppercase mb-8 text-emerald-400"
            style={{ fontFamily: "'Cormorant Garamond', serif", textShadow: "0 0 15px rgba(52, 211, 153, 0.4)" }}
          >
            {getActiveTitle()}
          </h1>
          
          {renderContent()}

        </motion.div>
      </main>
    </div>
  );
}