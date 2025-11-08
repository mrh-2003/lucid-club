import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Clock, 
  Calendar, 
  MapPin, 
  GalleryHorizontal, 
  Users, 
  LogOut, 
  Menu, 
  Plus, 
  CheckCircle, 
  XCircle, 
  Loader2, 
  Edit, 
  Trash2,
  HelpCircle,
  Star,
  Calendar as CalendarIcon
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { LucidLogo } from "../components/LucidLogo";
import { Sheet, SheetContent, SheetTrigger } from "../components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from "../components/ui/alert-dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { Calendar as UiCalendar } from "../components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { cn } from "../components/ui/utils";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { 
  faqService, 
  testimonialService, 
  eventService, 
  reservationService, 
  locationService, 
  galleryService, 
  userService,
  type Faq,
  type Testimonial,
  type Event,
  type Reservation,
  type Location,
  type GalleryImage,
  type User
} from "./adminService";
import { toast } from "sonner";

interface DataRow {
  id: string;
  createdAt: Date;
  [key: string]: any;
}

const navItems = [
  { id: "events", label: "Eventos", icon: Calendar },
  { id: "reservations", label: "Reservas", icon: Clock },
  { id: "locations", label: "Ubicaciones", icon: MapPin },
  { id: "gallery", label: "Galería", icon: GalleryHorizontal },
  { id: "testimonials", label: "Testimonios", icon: Star },
  { id: "faq", label: "Preguntas Frecuentes", icon: HelpCircle },
  { id: "users", label: "Usuarios", icon: Users },
];

interface AdminDashboardProps {
  onLogout: () => void;
}

type FormFieldConfig = {
  key: string;
  label: string;
  type: 'input' | 'textarea' | 'select' | 'date' | 'time';
  options?: { value: string; label: string }[];
  readOnly?: boolean;
};

type Status = 'success' | 'pending' | 'error' | 'active';

const StatusIcon = ({ status }: { status?: Status }) => {
  if (!status) return null;
  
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

function useFetchCollection<T extends DataRow>(service: { getAll: () => Promise<T[]> }) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await service.getAll();
      setItems(data);
      setError(null);
    } catch (err) {
      const errorMessage = (err as Error).message;
      setError(errorMessage);
      toast.error("Error al cargar datos", { description: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [service]);

  return { items, setItems, loading, error, refresh: fetchData };
}

interface CrudSectionProps<T extends DataRow> {
  title: string;
  description: string;
  model: FormFieldConfig[];
  items: T[];
  loading: boolean;
  onSave: (data: T | Omit<T, 'id' | 'createdAt'>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  statusColumnKey?: string;
}

function CrudSection<T extends DataRow>({
  title,
  description,
  model,
  items,
  loading,
  onSave,
  onDelete,
  statusColumnKey
}: CrudSectionProps<T>) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);
  const [deletingItem, setDeletingItem] = useState<T | null>(null);
  const [formData, setFormData] = useState<Partial<T>>({});

  const handleNew = () => {
    setEditingItem(null);
    setFormData({});
    setIsDialogOpen(true);
  };

  const handleEdit = (item: T) => {
    setEditingItem(item);
    setFormData(item);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (item: T) => {
    setDeletingItem(item);
    setIsAlertOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (deletingItem) {
      try {
        await onDelete(deletingItem.id);
        toast.success("Registro eliminado con éxito.");
        setDeletingItem(null);
        setIsAlertOpen(false);
      } catch (e) {
        toast.error("Error al eliminar", { description: (e as Error).message });
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSave = editingItem ? { ...formData, id: editingItem.id } : formData;

    try {
      await onSave(dataToSave as T | Omit<T, 'id' | 'createdAt'>);
      toast.success(editingItem ? "Registro actualizado" : "Registro creado");
      setIsDialogOpen(false);
      setEditingItem(null);
    } catch (e) {
      toast.error("Error al guardar", { description: (e as Error).message });
    }
  };

  const handleChange = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };
  
  const renderCellContent = (item: T, field: FormFieldConfig) => {
    const value = item[field.key];
    if (field.key === 'createdAt' && value instanceof Date) {
      return value.toLocaleString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    }
    return value;
  }

  const minTableWidth = statusColumnKey
    ? `${(model.length + 1) * 150 + 100}px`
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
              {description}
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
                  {model.map((field) => (
                    <TableHead
                      key={field.key}
                      className="text-emerald-100 uppercase tracking-wide text-sm p-4 whitespace-nowrap font-semibold"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {field.label}
                    </TableHead>
                  ))}
                  {statusColumnKey && (
                    <TableHead
                      className="text-emerald-100 uppercase tracking-wide text-sm p-4 whitespace-nowrap w-32 font-semibold"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      Estado
                    </TableHead>
                  )}
                  <TableHead className="text-right text-emerald-100 uppercase tracking-wide text-sm p-4 whitespace-nowrap w-40 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Acciones
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={model.length + (statusColumnKey ? 2 : 1)} className="p-4 text-center text-emerald-300/70">
                      <div className="flex justify-center items-center gap-2">
                        <Loader2 size={16} className="animate-spin" />
                        Cargando registros...
                      </div>
                    </TableCell>
                  </TableRow>
                ) : items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={model.length + (statusColumnKey ? 2 : 1)} className="p-4 text-center text-emerald-300/70">
                      No se encontraron registros.
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((item) => (
                    <TableRow
                      key={item.id}
                      className="text-emerald-300/80 transition-colors border-b border-zinc-800/50 hover:bg-zinc-800/90 last:border-b-0"
                    >
                      {model.map((field) => (
                        <TableCell key={field.key} className="p-4 whitespace-nowrap text-sm truncate max-w-xs">
                          {renderCellContent(item, field)}
                        </TableCell>
                      ))}

                      {statusColumnKey && (
                        <TableCell className="p-4 whitespace-nowrap w-32">
                          <div className="flex items-center gap-2">
                            <StatusIcon status={item[statusColumnKey] as Status} />
                            <span className="capitalize text-sm text-emerald-200">
                              {item[statusColumnKey]}
                            </span>
                          </div>
                        </TableCell>
                      )}

                      <TableCell className="text-right p-4 whitespace-nowrap w-40">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(item)}
                          className="text-emerald-400 hover:bg-emerald-400/20 mr-2 p-2 h-auto rounded-full"
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteClick(item)}
                          className="text-red-400 hover:bg-red-900/20 p-2 h-auto rounded-full"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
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
              {editingItem ? `Editar ${title.slice(0, -1)}` : `Añadir ${title.slice(0, -1)}`}
            </DialogTitle>
            <DialogDescription className="text-emerald-300/70 text-sm mt-1">
              Completa los campos para {editingItem ? 'actualizar' : 'crear'} el registro.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 pt-4">
            {model.filter(field => !field.readOnly).map((field) => (
              <div key={field.key} className="space-y-2">
                <Label htmlFor={`input-${field.key}`} className="text-emerald-300/80 tracking-wide">{field.label}</Label>
                {field.type === 'textarea' ? (
                  <Textarea
                    id={`input-${field.key}`}
                    placeholder={field.label}
                    required
                    value={formData[field.key] || ''}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className="bg-zinc-800 border-emerald-400/30 text-emerald-100 placeholder:text-emerald-300/50 focus-visible:border-emerald-400/60 focus-visible:ring-emerald-400/20 min-h-[100px]"
                  />
                ) : (
                  <Input
                    id={`input-${field.key}`}
                    placeholder={field.label}
                    required
                    value={formData[field.key] || ''}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className="bg-zinc-800 border-emerald-400/30 text-emerald-100 placeholder:text-emerald-300/50 focus-visible:border-emerald-400/60 focus-visible:ring-emerald-400/20"
                  />
                )}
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
              ¿Estás seguro de que deseas eliminar este registro? Esta acción no se puede deshacer.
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

const eventModel: FormFieldConfig[] = [
  { key: 'title', label: 'Evento', type: 'input' },
  { key: 'dj', label: 'DJ', type: 'input' },
  { key: 'date', label: 'Fecha', type: 'date' },
  { key: 'startTime', label: 'Inicio', type: 'time' },
  { key: 'endTime', label: 'Fin', type: 'time' },
  { key: 'genre', label: 'Género', type: 'select' },
  { key: 'price', label: 'Precio', type: 'input' },
  { key: 'createdAt', label: 'Creado el', type: 'input', readOnly: true },
];

const musicGenres = ["House", "Techno", "Trance", "Deep House", "Progressive", "Minimal", "Reggaeton", "Comercial", "EDM"];
const eventStatuses: { value: Event['status'], label: string }[] = [
  { value: 'active', label: 'Activo' },
  { value: 'pending', label: 'Pendiente' },
  { value: 'success', label: 'Finalizado' },
  { value: 'error', label: 'Cancelado' },
];

function EventManagement() {
  const { items, loading, refresh } = useFetchCollection(eventService);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Event | null>(null);
  const [deletingItem, setDeletingItem] = useState<Event | null>(null);
  const [formData, setFormData] = useState<Partial<Event>>({});
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

  const handleNew = () => {
    setEditingItem(null);
    setFormData({ status: 'pending', price: 0, genre: musicGenres[0], startTime: "22:00", endTime: "04:00" });
    setSelectedDate(new Date());
    setIsDialogOpen(true);
  };

  const handleEdit = (item: Event) => {
    setEditingItem(item);
    setFormData(item);
    setSelectedDate(item.date ? new Date(`${item.date}T12:00:00Z`) : new Date());
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (item: Event) => {
    setDeletingItem(item);
    setIsAlertOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (deletingItem) {
      try {
        await eventService.remove(deletingItem.id);
        toast.success("Evento eliminado con éxito.");
        setDeletingItem(null);
        setIsAlertOpen(false);
        await refresh();
      } catch (e) {
        toast.error("Error al eliminar", { description: (e as Error).message });
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const dataToSave: Partial<Event> = {
      ...formData,
      date: selectedDate ? format(selectedDate, "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd"),
      price: Number(formData.price) || 0,
    };

    try {
      if (editingItem) {
        const { id, createdAt, ...rest } = dataToSave;
        await eventService.update(editingItem.id, rest as UpdateModel<Event>);
        toast.success("Evento actualizado");
      } else {
        await eventService.create(dataToSave as CreateModel<Event>);
        toast.success("Evento creado");
      }
      setIsDialogOpen(false);
      setEditingItem(null);
      await refresh();
    } catch (e) {
      toast.error("Error al guardar", { description: (e as Error).message });
    }
  };

  const handleChange = (key: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };
  
  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    if (date) {
        handleChange('date', format(date, "yyyy-MM-dd"));
    }
  };

  const renderCellContent = (item: Event, field: FormFieldConfig) => {
    const value = item[field.key];
    if (field.key === 'createdAt' && value instanceof Date) {
      return value.toLocaleString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    }
    if (field.key === 'date' && typeof value === 'string') {
        try {
            return format(new Date(`${value}T12:00:00Z`), "PPP", { locale: es });
        } catch (e) {
            return value;
        }
    }
    if (field.key === 'price') {
        return `${value}€`;
    }
    return value;
  }

  return (
    <>
      <Card className="bg-zinc-900/80 border-emerald-400/20 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-zinc-900">
          <div className="space-y-1 mb-4 sm:mb-0">
            <CardTitle
              className="text-2xl tracking-wide uppercase text-emerald-300"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Eventos Próximos
            </CardTitle>
            <CardDescription className="text-emerald-300/60 text-sm">
              Gestión y edición de todos los registros de eventos.
            </CardDescription>
          </div>
          <Button
            variant="default"
            onClick={handleNew}
            className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-100 uppercase tracking-wider text-sm py-2 px-4 shadow-md shadow-emerald-500/20 transition-all"
          >
            <Plus size={16} className="mr-2" />
            Nuevo Evento
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto w-full">
            <Table>
              <TableHeader className="sticky top-0 bg-zinc-900/80">
                <TableRow className="border-b border-emerald-400/30">
                  {eventModel.map((field) => (
                    <TableHead key={field.key} className="text-emerald-100 uppercase tracking-wide text-sm p-4 whitespace-nowrap font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {field.label}
                    </TableHead>
                  ))}
                  <TableHead className="text-emerald-100 uppercase tracking-wide text-sm p-4 whitespace-nowrap w-32 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Estado
                  </TableHead>
                  <TableHead className="text-right text-emerald-100 uppercase tracking-wide text-sm p-4 whitespace-nowrap w-40 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Acciones
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                  {loading ? (
                  <TableRow>
                    <TableCell colSpan={eventModel.length + 2} className="p-4 text-center text-emerald-300/70">
                      <div className="flex justify-center items-center gap-2">
                        <Loader2 size={16} className="animate-spin" />
                        Cargando eventos...
                      </div>
                    </TableCell>
                  </TableRow>
                ) : items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={eventModel.length + 2} className="p-4 text-center text-emerald-300/70">
                      No se encontraron eventos.
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((item) => (
                    <TableRow key={item.id} className="text-emerald-300/80 transition-colors border-b border-zinc-800/50 hover:bg-zinc-800/90 last:border-b-0">
                      {eventModel.map((field) => (
                        <TableCell key={field.key} className="p-4 whitespace-nowrap text-sm truncate max-w-[200px]">
                          {renderCellContent(item, field)}
                        </TableCell>
                      ))}
                      <TableCell className="p-4 whitespace-nowrap w-32">
                        <div className="flex items-center gap-2">
                          <StatusIcon status={item.status as Status} />
                          <span className="capitalize text-sm text-emerald-200">
                            {eventStatuses.find(s => s.value === item.status)?.label || item.status}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right p-4 whitespace-nowrap w-40">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(item)} className="text-emerald-400 hover:bg-emerald-400/20 mr-2 p-2 h-auto rounded-full">
                          <Edit size={16} />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(item)} className="text-red-400 hover:bg-red-900/20 p-2 h-auto rounded-full">
                          <Trash2 size={16} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-zinc-900 border-emerald-400/30 text-emerald-300 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl tracking-wide uppercase text-emerald-300" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {editingItem ? "Editar Evento" : "Añadir Nuevo Evento"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 pt-4">
            
            <div className="space-y-2">
              <Label htmlFor="input-title" className="text-emerald-300/80 tracking-wide">Nombre del Evento</Label>
              <Input id="input-title" placeholder="Ej. Neon Nights" required value={formData.title || ''} onChange={(e) => handleChange('title', e.target.value)} className="bg-zinc-800 border-emerald-400/30 text-emerald-100 placeholder:text-emerald-300/50 focus-visible:border-emerald-400/60 focus-visible:ring-emerald-400/20" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="input-dj" className="text-emerald-300/80 tracking-wide">DJ</Label>
              <Input id="input-dj" placeholder="Ej. DJ Pulse" required value={formData.dj || ''} onChange={(e) => handleChange('dj', e.target.value)} className="bg-zinc-800 border-emerald-400/30 text-emerald-100 placeholder:text-emerald-300/50 focus-visible:border-emerald-400/60 focus-visible:ring-emerald-400/20" />
            </div>
            
            <div className="space-y-2">
              <Label className="text-emerald-300/80 tracking-wide">Fecha del Evento</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal bg-zinc-800 border-emerald-400/30 text-emerald-100 hover:bg-zinc-800 hover:text-emerald-100", !selectedDate && "text-emerald-300/50")}>
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, "PPP", { locale: es }) : <span>Selecciona una fecha</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-zinc-900 border-emerald-400/30 text-emerald-300">
                  <UiCalendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateSelect}
                    initialFocus
                    locale={es}
                    className="[&_button]:text-emerald-300 [&_button:hover]:bg-emerald-400/10 [&_button:focus]:bg-emerald-400/10 data-[selected]:bg-emerald-400/20"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="input-startTime" className="text-emerald-300/80 tracking-wide">Hora Inicio</Label>
                <Input id="input-startTime" type="time" required value={formData.startTime || ''} onChange={(e) => handleChange('startTime', e.target.value)} className="bg-zinc-800 border-emerald-400/30 text-emerald-100 placeholder:text-emerald-300/50 focus-visible:border-emerald-400/60 focus-visible:ring-emerald-400/20" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="input-endTime" className="text-emerald-300/80 tracking-wide">Hora Fin</Label>
                <Input id="input-endTime" type="time" required value={formData.endTime || ''} onChange={(e) => handleChange('endTime', e.target.value)} className="bg-zinc-800 border-emerald-400/30 text-emerald-100 placeholder:text-emerald-300/50 focus-visible:border-emerald-400/60 focus-visible:ring-emerald-400/20" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="input-genre" className="text-emerald-300/80 tracking-wide">Género Musical</Label>
                  <Select value={formData.genre || ''} onValueChange={(value) => handleChange('genre', value)}>
                    <SelectTrigger className="bg-zinc-800 border-emerald-400/30 text-emerald-100 focus:border-emerald-400/60 focus:ring-emerald-400/20">
                      <SelectValue placeholder="Selecciona un género" />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-emerald-400/30 text-emerald-100">
                      {musicGenres.map(genre => (
                        <SelectItem key={genre} value={genre} className="focus:bg-emerald-400/10 focus:text-emerald-100">{genre}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="input-price" className="text-emerald-300/80 tracking-wide">Costo Entrada (€)</Label>
                  <Input id="input-price" type="number" min="0" placeholder="Ej. 30" required value={formData.price || 0} onChange={(e) => handleChange('price', e.target.valueAsNumber)} className="bg-zinc-800 border-emerald-400/30 text-emerald-100 placeholder:text-emerald-300/50 focus-visible:border-emerald-400/60 focus-visible:ring-emerald-400/20" />
                </div>
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="input-status" className="text-emerald-300/80 tracking-wide">Estado</Label>
                <Select value={formData.status || 'pending'} onValueChange={(value) => handleChange('status', value)}>
                    <SelectTrigger className="bg-zinc-800 border-emerald-400/30 text-emerald-100 focus:border-emerald-400/60 focus:ring-emerald-400/20">
                      <SelectValue placeholder="Selecciona un estado" />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-emerald-400/30 text-emerald-100">
                      {eventStatuses.map(status => (
                        <SelectItem key={status.value} value={status.value} className="focus:bg-emerald-400/10 focus:text-emerald-100">{status.label}</SelectItem>
                      ))}
                    </SelectContent>
                </Select>
            </div>

            <Button type="submit" className="w-full bg-emerald-400/20 hover:bg-emerald-400/30 border border-emerald-400/50 text-emerald-100 tracking-wider uppercase mt-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {editingItem ? "Guardar Cambios" : "Crear Evento"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent className="bg-zinc-900 border-red-400/30 text-emerald-300">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl tracking-wide uppercase text-red-400" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Confirmar Eliminación
            </AlertDialogTitle>
            <AlertDialogDescription className="text-emerald-300/70">
              ¿Estás seguro de que deseas eliminar este evento? Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-end space-x-3 pt-4">
            <AlertDialogCancel asChild>
              <Button variant="outline" className="bg-zinc-800 border-emerald-400/30 text-emerald-300 hover:bg-zinc-700">
                Cancelar
              </Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button variant="destructive" onClick={handleConfirmDelete} className="bg-red-500/20 border border-red-400/50 text-red-300 hover:bg-red-500/30">
                Eliminar
              </Button>
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
        
const faqModel: FormFieldConfig[] = [
  { key: 'question', label: 'Pregunta', type: 'textarea' },
  { key: 'answer', label: 'Respuesta', type: 'textarea' },
  { key: 'createdAt', label: 'Creado el', type: 'input', readOnly: true },
];

function FaqManagement() {
  const { items, loading, refresh } = useFetchCollection(faqService);

  const handleSave = async (data: Faq | Omit<Faq, 'id' | 'createdAt'>) => {
    if ('id' in data) {
      const { id, createdAt, ...rest } = data;
      await faqService.update(id, rest as UpdateModel<Faq>);
    } else {
      await faqService.create(data as CreateModel<Faq>);
    }
    await refresh();
  };

  const handleDelete = async (id: string) => {
    await faqService.remove(id);
    await refresh();
  };

  return (
    <CrudSection
      title="Preguntas Frecuentes"
      description="Gestión y edición de todas las preguntas frecuentes."
      model={faqModel}
      items={items}
      onSave={handleSave}
      onDelete={handleDelete}
      loading={loading}
    />
  );
}

const testimonialModel: FormFieldConfig[] = [
  { key: 'name', label: 'Nombre', type: 'input' },
  { key: 'role', label: 'Cargo', type: 'input' },
  { key: 'quote', label: 'Testimonio', type: 'textarea' },
  { key: 'createdAt', label: 'Creado el', type: 'input', readOnly: true },
];

function TestimonialManagement() {
  const { items, loading, refresh } = useFetchCollection(testimonialService);

  const handleSave = async (data: Testimonial | Omit<Testimonial, 'id' | 'createdAt'>) => {
    if ('id' in data) {
      const { id, createdAt, ...rest } = data;
      await testimonialService.update(id, rest as UpdateModel<Testimonial>);
    } else {
      await testimonialService.create(data as CreateModel<Testimonial>);
    }
    await refresh();
  };

  const handleDelete = async (id: string) => {
    await testimonialService.remove(id);
    await refresh();
  };

  return (
    <CrudSection
      title="Testimonios"
      description="Gestión y edición de todos los testimonios."
      model={testimonialModel}
      items={items}
      onSave={handleSave}
      onDelete={handleDelete}
      loading={loading}
    />
  );
}

function PlaceholderCrud({ title, model, statusColumnKey, service }: { title: string, model: FormFieldConfig[], statusColumnKey?: string, service: { getAll: () => Promise<any[]> } }) {
  const { items, loading, refresh } = useFetchCollection(service);
  
  const handleSave = async () => {
    toast.info("Funcionalidad no implementada", { description: `El guardado para ${title} aún no está conectado.` });
  };
  
  const handleDelete = async () => {
    toast.info("Funcionalidad no implementada", { description: `La eliminación para ${title} aún no está conectada.` });
  };

  return (
    <CrudSection
      title={title}
      description={`Gestión y edición de todos los registros de ${title.toLowerCase()}.`}
      model={model}
      items={items}
      onSave={handleSave}
      onDelete={handleDelete}
      loading={loading}
      statusColumnKey={statusColumnKey}
    />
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
        return <EventManagement />;
      case "reservations":
        return <PlaceholderCrud
          title="Reservas VIP"
          model={[
            { key: "client", label: "Cliente", type: "input" },
            { key: "venue", label: "Sede", type: "input" },
            { key: "date", label: "Fecha", type: "input" },
            { key: "time", label: "Hora", type: "input" },
            { key: "people", label: "Personas", type: "input" },
            { key: 'createdAt', label: 'Creado el', type: 'input', readOnly: true },
          ]}
          statusColumnKey="status"
          service={reservationService}
        />;
      case "locations":
        return <PlaceholderCrud
          title="Sedes"
          model={[
            { key: "name", label: "Nombre", type: "input" },
            { key: "city", label: "Ciudad", type: "input" },
            { key: "address", label: "Dirección", type: "input" },
            { key: "hours", label: "Horario", type: "input" },
            { key: 'createdAt', label: 'Creado el', type: 'input', readOnly: true },
          ]}
          service={locationService}
        />;
      case "gallery":
        return <PlaceholderCrud
          title="Galería de Imágenes"
          model={[
            { key: "title", label: "Título", type: "input" },
            { key: "url", label: "URL/ID", type: "input" },
            { key: "description", label: "Descripción", type: "input" },
            { key: "location", label: "Ubicación", type: "input" },
            { key: 'createdAt', label: 'Creado el', type: 'input', readOnly: true },
          ]}
          service={galleryService}
        />;
      case "testimonials":
        return <TestimonialManagement />;
      case "faq":
        return <FaqManagement />;
      case "users":
        return <PlaceholderCrud
          title="Usuarios"
          model={[
            { key: "name", label: "Nombre", type: "input" },
            { key: "email", label: "Email", type: "input" },
            { key: "role", label: "Rol", type: "input" },
            { key: "registered", label: "Registro", type: "input" },
            { key: "lastAccess", label: "Último Acceso", type: "input" },
            { key: 'createdAt', label: 'Creado el', type: 'input', readOnly: true },
          ]}
          statusColumnKey="status"
          service={userService}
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