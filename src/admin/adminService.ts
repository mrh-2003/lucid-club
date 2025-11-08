import { db } from "../firebase";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  CollectionReference,
  DocumentData,
  QuerySnapshot,
  Timestamp,
  orderBy,
  query,
} from "firebase/firestore";

interface BaseDocument {
  id: string;
  createdAt: Date;
}

export interface Faq extends BaseDocument {
  question: string;
  answer: string;
  status: 'active' | 'inactive';
}

export interface Testimonial extends BaseDocument {
  name: string;
  role: string;
  quote: string;
  base64Image: string;
  status: 'active' | 'inactive';
}

export interface Event extends BaseDocument {
  title: string;
  dj: string;
  date: string;
  startTime: string;
  endTime: string;
  genre: string;
  price: number;
  status: 'success' | 'pending' | 'error' | 'active';
}

export interface Reservation extends BaseDocument {
  client: string;
  venue: string;
  date: string;
  time: string;
  people: string;
  status: 'success' | 'pending' | 'error' | 'active';
}

export interface Location extends BaseDocument {
  name: string;
  address: string;
  district: string;
  phone: string;
  openTime: string;
  closeTime: string;
  latitude: number;
  longitude: number;
  status: 'active' | 'inactive';
}

export interface GalleryImage extends BaseDocument {
  name: string;
  base64Image: string;
  status: 'active' | 'inactive';
}

export interface User extends BaseDocument {
  name: string;
  email: string;
  role: string;
  registered: string;
  lastAccess: string;
  status: 'active' | 'pending' | 'error';
}

type ModelWithId = { id: string; createdAt: Date } & DocumentData;
type CreateModel<T extends ModelWithId> = Omit<T, 'id' | 'createdAt'>;
type UpdateModel<T extends ModelWithId> = Partial<Omit<T, 'id' | 'createdAt'>>;

const createCrudService = <T extends ModelWithId>(collectionName: string) => {
  const collectionRef = collection(db, collectionName) as CollectionReference<Omit<T, 'id'>>;

  const getAll = async (): Promise<T[]> => {
    const q = query(collectionRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
      const data = doc.data();
      const createdAt = (data.createdAt as Timestamp)?.toDate ? (data.createdAt as Timestamp).toDate() : (data.createdAt || new Date());
      return { id: doc.id, ...data, createdAt } as T;
    });
  };

  const create = async (data: CreateModel<T>): Promise<T> => {
    const dataWithTimestamp = {
      ...data,
      createdAt: new Date(),
    };
    const docRef = await addDoc(collectionRef, dataWithTimestamp as DocumentData);
    return { id: docRef.id, ...dataWithTimestamp } as T;
  };

  const update = async (id: string, data: UpdateModel<T>): Promise<void> => {
    const docRef = doc(db, collectionName, id);
    await updateDoc(docRef, data as DocumentData);
  };

  const remove = async (id: string): Promise<void> => {
    const docRef = doc(db, collectionName, id);
    await deleteDoc(docRef);
  };

  return { getAll, create, update, remove };
};

export const faqService = createCrudService<Faq>("faqs");
export const testimonialService = createCrudService<Testimonial>("testimonials");
export const eventService = createCrudService<Event>("events");
export const reservationService = createCrudService<Reservation>("reservations");
export const locationService = createCrudService<Location>("locations");
export const galleryService = createCrudService<GalleryImage>("gallery");
export const userService = createCrudService<User>("users");