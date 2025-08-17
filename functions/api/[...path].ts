// Cloudflare Pages Function for API routes
interface Env {
  // Define any environment variables here
}

// Sample data for the beach club - this would normally come from a database
const menuItems = [
  {
    "id": "1",
    "name": "Caribbean Ceviche",
    "description": "Fresh fish marinated in lime juice with red onions, cilantro, and tropical fruits",
    "price": 18,
    "category": "starters",
    "imageUrl": "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&h=600&fit=crop&auto=format"
  },
  {
    "id": "2", 
    "name": "Mango Habanero Wings",
    "description": "Crispy chicken wings glazed with sweet mango and spicy habanero sauce",
    "price": 16,
    "category": "starters",
    "imageUrl": "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&h=300&fit=crop"
  },
  {
    "id": "3",
    "name": "Grilled Mahi-Mahi",
    "description": "Fresh local catch grilled to perfection with coconut rice and plantains",
    "price": 28,
    "category": "mains", 
    "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&h=300&fit=crop"
  },
  {
    "id": "4",
    "name": "Jerk Chicken Bowl",
    "description": "Spiced jerk chicken over coconut rice with black beans and tropical salsa",
    "price": 24,
    "category": "mains",
    "imageUrl": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&h=300&fit=crop"
  },
  {
    "id": "5",
    "name": "Coconut Flan",
    "description": "Creamy coconut custard with caramelized sugar and toasted coconut flakes",
    "price": 12,
    "category": "desserts",
    "imageUrl": "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&h=300&fit=crop"
  },
  {
    "id": "6",
    "name": "Rum Punch",
    "description": "Classic Caribbean rum punch with tropical fruit juices and a splash of grenadine",
    "price": 14,
    "category": "cocktails",
    "imageUrl": "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500&h=300&fit=crop"
  }
];

const events = [
  {
    "id": "1",
    "title": "Sunset Beach Party",
    "description": "Dance the night away with live DJ, tropical cocktails, and beachfront vibes",
    "date": "2025-01-25T18:00:00Z",
    "endDate": "2025-01-25T23:00:00Z",
    "imageUrl": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
    "maxAttendees": 100,
    "currentAttendees": 45,
    "createdAt": "2025-01-17T00:00:00Z"
  },
  {
    "id": "2", 
    "title": "Caribbean Cooking Class",
    "description": "Learn to cook authentic Caribbean dishes with our head chef",
    "date": "2025-01-28T16:00:00Z",
    "endDate": "2025-01-28T19:00:00Z",
    "imageUrl": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=400&fit=crop",
    "maxAttendees": 20,
    "currentAttendees": 12,
    "createdAt": "2025-01-17T00:00:00Z"
  }
];

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace('/api/', '');

  // CORS headers
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  try {
    // Menu endpoints
    if (path === 'menu' && request.method === 'GET') {
      return new Response(JSON.stringify(menuItems), {
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      });
    }

    if (path.startsWith('menu/') && request.method === 'GET') {
      const category = path.split('/')[1];
      const filteredItems = menuItems.filter(item => item.category === category);
      return new Response(JSON.stringify(filteredItems), {
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      });
    }

    // Events endpoints
    if (path === 'events' && request.method === 'GET') {
      return new Response(JSON.stringify(events), {
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      });
    }

    // Reservations endpoint
    if (path === 'reservations' && request.method === 'POST') {
      const body = await request.json();
      const reservation = {
        id: Math.random().toString(36).substr(2, 9),
        ...body,
        createdAt: new Date().toISOString(),
        status: 'confirmed'
      };
      
      return new Response(JSON.stringify(reservation), {
        status: 201,
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      });
    }

    // Event RSVP endpoint
    if (path.startsWith('events/') && path.endsWith('/rsvp') && request.method === 'POST') {
      const eventId = path.split('/')[1];
      const body = await request.json();
      
      const rsvp = {
        id: Math.random().toString(36).substr(2, 9),
        eventId,
        ...body,
        createdAt: new Date().toISOString()
      };
      
      return new Response(JSON.stringify(rsvp), {
        status: 201,
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      });
    }

    return new Response('Not Found', { 
      status: 404, 
      headers: corsHeaders 
    });

  } catch (error) {
    console.error('API Error:', error);
    return new Response('Internal Server Error', { 
      status: 500, 
      headers: corsHeaders 
    });
  }
};