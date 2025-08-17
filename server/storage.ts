import { 
  type User, 
  type InsertUser,
  type MenuItem,
  type InsertMenuItem,
  type Event,
  type InsertEvent,
  type Reservation,
  type InsertReservation,
  type EventRsvp,
  type InsertEventRsvp,
  type GalleryImage,
  type InsertGalleryImage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Menu Items
  getMenuItems(category?: string): Promise<MenuItem[]>;
  getMenuItem(id: string): Promise<MenuItem | undefined>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  
  // Events
  getEvents(): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  
  // Reservations
  getReservations(): Promise<Reservation[]>;
  getReservation(id: string): Promise<Reservation | undefined>;
  createReservation(reservation: InsertReservation): Promise<Reservation>;
  
  // Event RSVPs
  getEventRsvps(eventId: string): Promise<EventRsvp[]>;
  createEventRsvp(rsvp: InsertEventRsvp): Promise<EventRsvp>;
  
  // Gallery
  getGalleryImages(category?: string): Promise<GalleryImage[]>;
  createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private menuItems: Map<string, MenuItem>;
  private events: Map<string, Event>;
  private reservations: Map<string, Reservation>;
  private eventRsvps: Map<string, EventRsvp>;
  private galleryImages: Map<string, GalleryImage>;

  constructor() {
    this.users = new Map();
    this.menuItems = new Map();
    this.events = new Map();
    this.reservations = new Map();
    this.eventRsvps = new Map();
    this.galleryImages = new Map();
    
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample menu items
    const menuData: InsertMenuItem[] = [
      {
        name: "Caribbean Ceviche",
        description: "Fresh catch of the day marinated in citrus, mango, and red onion with a hint of coconut",
        price: "18.00",
        category: "starters",
        imageUrl: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&h=600&fit=crop&auto=format",
        isSignature: true,
        isAvailable: true
      },
      {
        name: "Grilled Caribbean Lobster",
        description: "Locally caught lobster grilled to perfection with coconut rice and seasonal vegetables",
        price: "42.00",
        category: "mains",
        imageUrl: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800",
        isSignature: true,
        isAvailable: true
      },
      {
        name: "Sunset Paradise",
        description: "Premium rum, passion fruit, mango, and a splash of champagne with edible flowers",
        price: "16.00",
        category: "cocktails",
        imageUrl: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800",
        isSignature: true,
        isAvailable: true
      },
      {
        name: "Coconut Panna Cotta",
        description: "Silky coconut dessert with tropical fruit compote and toasted coconut flakes",
        price: "12.00",
        category: "desserts",
        imageUrl: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800",
        isSignature: false,
        isAvailable: true
      }
    ];

    menuData.forEach(item => {
      const id = randomUUID();
      this.menuItems.set(id, { 
        ...item, 
        id, 
        createdAt: new Date(),
        isSignature: item.isSignature ?? false,
        isAvailable: item.isAvailable ?? true
      });
    });

    // Sample events
    const eventsData: InsertEvent[] = [
      {
        title: "Sunset Beach Party",
        description: "Dance under the stars with live DJ sets, tropical cocktails, and beach vibes. Special guest DJ from Miami spinning the best Caribbean and house music.",
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Next week
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000), // 6 hours later
        imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
        maxAttendees: 150
      },
      {
        title: "Acoustic Sessions",
        description: "Intimate evening of acoustic music featuring local artists. Enjoy craft cocktails and gourmet tapas while listening to soulful melodies by the ocean.",
        date: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), // In 12 days
        endDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000), // 4 hours later
        imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
        maxAttendees: 80
      }
    ];

    eventsData.forEach(event => {
      const id = randomUUID();
      this.events.set(id, { 
        ...event, 
        id, 
        currentAttendees: 0, 
        createdAt: new Date(),
        endDate: event.endDate || null,
        maxAttendees: event.maxAttendees || null
      });
    });

    // Sample gallery images
    const galleryData: InsertGalleryImage[] = [
      {
        imageUrl: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600",
        caption: "Signature cocktails with tropical garnish",
        category: "drinks"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
        caption: "Beachfront dining with ocean view",
        category: "atmosphere"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600",
        caption: "Fresh seafood platter",
        category: "food"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
        caption: "Sunset view from terrace",
        category: "atmosphere"
      }
    ];

    galleryData.forEach(image => {
      const id = randomUUID();
      this.galleryImages.set(id, { 
        ...image, 
        id, 
        createdAt: new Date(),
        caption: image.caption || null,
        category: image.category || null
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMenuItems(category?: string): Promise<MenuItem[]> {
    const items = Array.from(this.menuItems.values());
    if (category) {
      return items.filter(item => item.category === category);
    }
    return items;
  }

  async getMenuItem(id: string): Promise<MenuItem | undefined> {
    return this.menuItems.get(id);
  }

  async createMenuItem(item: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const menuItem: MenuItem = { 
      ...item, 
      id, 
      createdAt: new Date(),
      isSignature: item.isSignature ?? false,
      isAvailable: item.isAvailable ?? true
    };
    this.menuItems.set(id, menuItem);
    return menuItem;
  }

  async getEvents(): Promise<Event[]> {
    return Array.from(this.events.values()).sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const newEvent: Event = { 
      ...event, 
      id, 
      currentAttendees: 0, 
      createdAt: new Date(),
      endDate: event.endDate || null,
      maxAttendees: event.maxAttendees || null
    };
    this.events.set(id, newEvent);
    return newEvent;
  }

  async getReservations(): Promise<Reservation[]> {
    return Array.from(this.reservations.values()).sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async getReservation(id: string): Promise<Reservation | undefined> {
    return this.reservations.get(id);
  }

  async createReservation(reservation: InsertReservation): Promise<Reservation> {
    const id = randomUUID();
    const newReservation: Reservation = { 
      ...reservation, 
      id, 
      status: "pending", 
      createdAt: new Date(),
      specialRequests: reservation.specialRequests || null
    };
    this.reservations.set(id, newReservation);
    return newReservation;
  }

  async getEventRsvps(eventId: string): Promise<EventRsvp[]> {
    return Array.from(this.eventRsvps.values()).filter(rsvp => rsvp.eventId === eventId);
  }

  async createEventRsvp(rsvp: InsertEventRsvp): Promise<EventRsvp> {
    const id = randomUUID();
    const newRsvp: EventRsvp = { 
      ...rsvp, 
      id, 
      createdAt: new Date(),
      customerPhone: rsvp.customerPhone || null
    };
    this.eventRsvps.set(id, newRsvp);
    
    // Update event attendee count
    const event = this.events.get(rsvp.eventId);
    if (event) {
      event.currentAttendees = (event.currentAttendees || 0) + 1;
      this.events.set(rsvp.eventId, event);
    }
    
    return newRsvp;
  }

  async getGalleryImages(category?: string): Promise<GalleryImage[]> {
    const images = Array.from(this.galleryImages.values());
    if (category) {
      return images.filter(image => image.category === category);
    }
    return images.sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage> {
    const id = randomUUID();
    const newImage: GalleryImage = { 
      ...image, 
      id, 
      createdAt: new Date(),
      caption: image.caption || null,
      category: image.category || null
    };
    this.galleryImages.set(id, newImage);
    return newImage;
  }
}

export const storage = new MemStorage();
