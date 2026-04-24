import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
  import { LogOut, Search, RefreshCw, CalendarDays, Users, ClipboardList, Plus, Trash2, Edit, Image, Star, FileText, Upload, X, Save } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  confirmed: 'bg-green-100 text-green-800 border-green-300',
  cancelled: 'bg-red-100 text-red-800 border-red-300',
};

const AdminDashboard = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [siteContent, setSiteContent] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('bookings');
  const navigate = useNavigate();
  const { toast } = useToast();

  // Dialog states
  const [roomDialog, setRoomDialog] = useState(false);
  const [editingRoom, setEditingRoom] = useState<any>(null);
  const [reviewDialog, setReviewDialog] = useState(false);
  const [editingReview, setEditingReview] = useState<any>(null);
  const [contentDialog, setContentDialog] = useState(false);
  const [editingContent, setEditingContent] = useState<any>(null);

  // Form states
  const [roomForm, setRoomForm] = useState({ name_en: '', name_bn: '', type_en: '', type_bn: '', price: '', price_max: '', capacity: '2', beds: '1', rating: '4.5', review_count: '0', sort_order: '0', description_en: '', description_bn: '', features: [] as string[], features_bn: [] as string[], is_active: true });
  const [featureInput, setFeatureInput] = useState('');
  const [featureBnInput, setFeatureBnInput] = useState('');
  const [roomImageFile, setRoomImageFile] = useState<File | null>(null);
  const [roomImagePreview, setRoomImagePreview] = useState<string | null>(null);
  const [reviewForm, setReviewForm] = useState({ name: '', location_en: '', location_bn: '', text_en: '', text_bn: '', rating: '5' });
  const [contentForm, setContentForm] = useState({ key: '', value_en: '', value_bn: '' });

  const fetchAll = useCallback(async () => {
    setLoading(true);
    const [b, r, g, t, s] = await Promise.all([
      supabase.from('bookings').select('*').order('created_at', { ascending: false }),
      supabase.from('rooms').select('*').order('sort_order'),
      supabase.from('gallery_images').select('*').order('sort_order'),
      supabase.from('testimonials').select('*').order('created_at', { ascending: false }),
      supabase.from('site_content').select('*').order('key'),
    ]);
    setBookings(b.data || []);
    setRooms(r.data || []);
    setGallery(g.data || []);
    setTestimonials(t.data || []);
    setSiteContent(s.data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate('/admin/login');
      else fetchAll();
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) navigate('/admin/login');
    });
    return () => subscription.unsubscribe();
  }, [navigate, fetchAll]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  // === BOOKINGS ===
  const updateBookingStatus = async (id: string, newStatus: string) => {
    const { error } = await supabase.from('bookings').update({ status: newStatus }).eq('id', id);
    if (error) toast({ title: 'Error', description: error.message, variant: 'destructive' });
    else { toast({ title: 'Updated' }); fetchAll(); }
  };

  const deleteBooking = async (id: string) => {
    if (!confirm('Delete this booking?')) return;
    await supabase.from('bookings').delete().eq('id', id);
    toast({ title: 'Deleted' }); fetchAll();
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch = b.guest_name?.toLowerCase().includes(search.toLowerCase()) || b.phone?.includes(search);
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // === ROOMS ===
  const openRoomEdit = (room?: any) => {
    if (room) {
      setEditingRoom(room);
      setRoomForm({
        name_en: room.name_en, name_bn: room.name_bn,
        type_en: room.type_en || '', type_bn: room.type_bn || '',
        price: String(room.price), price_max: room.price_max ? String(room.price_max) : '',
        capacity: String(room.capacity || 2), beds: String(room.beds || 1),
        rating: String(room.rating || 4.5), review_count: String(room.review_count || 0),
        sort_order: String(room.sort_order || 0),
        description_en: room.description_en || '', description_bn: room.description_bn || '',
        features: room.features || [], features_bn: room.features_bn || [],
        is_active: room.is_active !== false,
      });
      setRoomImagePreview(room.image_url || null);
    } else {
      setEditingRoom(null);
      setRoomForm({ name_en: '', name_bn: '', type_en: '', type_bn: '', price: '', price_max: '', capacity: '2', beds: '1', rating: '4.5', review_count: '0', sort_order: '0', description_en: '', description_bn: '', features: [], features_bn: [], is_active: true });
      setRoomImagePreview(null);
    }
    setRoomImageFile(null);
    setFeatureInput('');
    setFeatureBnInput('');
    setRoomDialog(true);
  };

  const saveRoom = async () => {
    const data: any = {
      name_en: roomForm.name_en,
      name_bn: roomForm.name_bn,
      type_en: roomForm.type_en,
      type_bn: roomForm.type_bn,
      price: parseInt(roomForm.price) || 0,
      price_max: roomForm.price_max ? parseInt(roomForm.price_max) : null,
      capacity: parseInt(roomForm.capacity) || 2,
      beds: parseInt(roomForm.beds) || 1,
      rating: parseFloat(roomForm.rating) || 4.5,
      review_count: parseInt(roomForm.review_count) || 0,
      sort_order: parseInt(roomForm.sort_order) || 0,
      description_en: roomForm.description_en,
      description_bn: roomForm.description_bn,
      features: roomForm.features,
      features_bn: roomForm.features_bn,
      is_active: roomForm.is_active,
    };

    let roomId = editingRoom?.id;
    if (editingRoom) {
      await supabase.from('rooms').update(data).eq('id', editingRoom.id);
    } else {
      const { data: inserted } = await supabase.from('rooms').insert(data).select('id').maybeSingle();
      roomId = inserted?.id;
    }

    if (roomImageFile && roomId) {
      const ext = roomImageFile.name.split('.').pop();
      const path = `rooms/${roomId}.${ext}`;
      await supabase.storage.from('media').upload(path, roomImageFile, { upsert: true });
      const { data: { publicUrl } } = supabase.storage.from('media').getPublicUrl(path);
      await supabase.from('rooms').update({ image_url: publicUrl }).eq('id', roomId);
    }

    setRoomDialog(false);
    toast({ title: editingRoom ? 'কটেজ আপডেট হয়েছে' : 'কটেজ যোগ হয়েছে' });
    fetchAll();
  };

  const deleteRoom = async (id: string) => {
    if (!confirm('Delete this room?')) return;
    await supabase.from('rooms').delete().eq('id', id);
    toast({ title: 'Room Deleted' }); fetchAll();
  };

  const uploadRoomImage = async (id: string, file: File) => {
    const ext = file.name.split('.').pop();
    const path = `rooms/${id}.${ext}`;
    await supabase.storage.from('media').upload(path, file, { upsert: true });
    const { data: { publicUrl } } = supabase.storage.from('media').getPublicUrl(path);
    await supabase.from('rooms').update({ image_url: publicUrl }).eq('id', id);
    toast({ title: 'Image Uploaded' }); fetchAll();
  };

  // === GALLERY ===
  const uploadGalleryImage = async (file: File) => {
    const id = crypto.randomUUID();
    const ext = file.name.split('.').pop();
    const path = `gallery/${id}.${ext}`;
    await supabase.storage.from('media').upload(path, file);
    const { data: { publicUrl } } = supabase.storage.from('media').getPublicUrl(path);
    await supabase.from('gallery_images').insert({ image_url: publicUrl, title_en: file.name });
    toast({ title: 'Image Added' }); fetchAll();
  };

  const deleteGalleryImage = async (item: any) => {
    if (!confirm('Delete this image?')) return;
    await supabase.from('gallery_images').delete().eq('id', item.id);
    toast({ title: 'Image Deleted' }); fetchAll();
  };

  // === TESTIMONIALS ===
  const openReviewEdit = (review?: any) => {
    if (review) {
      setEditingReview(review);
      setReviewForm({ name: review.name, location_en: review.location_en || '', location_bn: review.location_bn || '', text_en: review.text_en, text_bn: review.text_bn, rating: String(review.rating) });
    } else {
      setEditingReview(null);
      setReviewForm({ name: '', location_en: '', location_bn: '', text_en: '', text_bn: '', rating: '5' });
    }
    setReviewDialog(true);
  };

  const saveReview = async () => {
    const data = { ...reviewForm, rating: parseInt(reviewForm.rating) };
    if (editingReview) {
      await supabase.from('testimonials').update(data).eq('id', editingReview.id);
    } else {
      await supabase.from('testimonials').insert(data);
    }
    setReviewDialog(false);
    toast({ title: editingReview ? 'Review Updated' : 'Review Added' });
    fetchAll();
  };

  const deleteReview = async (id: string) => {
    if (!confirm('Delete this review?')) return;
    await supabase.from('testimonials').delete().eq('id', id);
    toast({ title: 'Review Deleted' }); fetchAll();
  };

  // === SITE CONTENT ===
  const openContentEdit = (content: any) => {
    setEditingContent(content);
    setContentForm({ key: content.key, value_en: content.value_en || '', value_bn: content.value_bn || '' });
    setContentDialog(true);
  };

  const saveContent = async () => {
    await supabase.from('site_content').update({ value_en: contentForm.value_en, value_bn: contentForm.value_bn }).eq('id', editingContent.id);
    setContentDialog(false);
    toast({ title: 'Content Updated' });
    fetchAll();
  };

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold font-display">Admin Dashboard</h1>
            <p className="text-sm opacity-80">Nirjon Nature's Hideout</p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout} className="text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10">
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-5 mb-6">
            <TabsTrigger value="bookings" className="text-xs sm:text-sm"><ClipboardList className="w-4 h-4 mr-1 hidden sm:inline" /> Bookings</TabsTrigger>
            <TabsTrigger value="rooms" className="text-xs sm:text-sm"><CalendarDays className="w-4 h-4 mr-1 hidden sm:inline" /> Rooms</TabsTrigger>
            <TabsTrigger value="gallery" className="text-xs sm:text-sm"><Image className="w-4 h-4 mr-1 hidden sm:inline" /> Gallery</TabsTrigger>
            <TabsTrigger value="reviews" className="text-xs sm:text-sm"><Star className="w-4 h-4 mr-1 hidden sm:inline" /> Reviews</TabsTrigger>
            <TabsTrigger value="content" className="text-xs sm:text-sm"><FileText className="w-4 h-4 mr-1 hidden sm:inline" /> Content</TabsTrigger>
          </TabsList>

          {/* BOOKINGS TAB */}
          <TabsContent value="bookings" className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card><CardContent className="flex items-center gap-4 p-4"><div className="p-3 bg-primary/10 rounded-full"><ClipboardList className="w-6 h-6 text-primary" /></div><div><p className="text-sm text-muted-foreground">Total</p><p className="text-2xl font-bold">{stats.total}</p></div></CardContent></Card>
              <Card><CardContent className="flex items-center gap-4 p-4"><div className="p-3 bg-yellow-100 rounded-full"><CalendarDays className="w-6 h-6 text-yellow-700" /></div><div><p className="text-sm text-muted-foreground">Pending</p><p className="text-2xl font-bold">{stats.pending}</p></div></CardContent></Card>
              <Card><CardContent className="flex items-center gap-4 p-4"><div className="p-3 bg-green-100 rounded-full"><Users className="w-6 h-6 text-green-700" /></div><div><p className="text-sm text-muted-foreground">Confirmed</p><p className="text-2xl font-bold">{stats.confirmed}</p></div></CardContent></Card>
            </div>
            <Card>
              <CardHeader><CardTitle className="text-lg flex items-center justify-between"><span>Bookings</span><Button variant="outline" size="sm" onClick={fetchAll}><RefreshCw className="w-4 h-4 mr-1" /> Refresh</Button></CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" /></div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="w-full sm:w-[160px]"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="pending">Pending</SelectItem><SelectItem value="confirmed">Confirmed</SelectItem><SelectItem value="cancelled">Cancelled</SelectItem></SelectContent></Select>
                </div>
                {loading ? <div className="py-10 flex justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div> : filteredBookings.length === 0 ? <p className="text-center text-muted-foreground py-10">No bookings found.</p> : (
                  <div className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Guest</TableHead><TableHead>Phone</TableHead><TableHead>Room</TableHead><TableHead>Check-in</TableHead><TableHead>Check-out</TableHead><TableHead>Status</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader><TableBody>
                    {filteredBookings.map(b => (
                      <TableRow key={b.id}>
                        <TableCell className="font-medium">{b.guest_name}</TableCell>
                        <TableCell>{b.phone}</TableCell>
                        <TableCell>{b.room_type}</TableCell>
                        <TableCell>{format(new Date(b.check_in), 'dd MMM yyyy')}</TableCell>
                        <TableCell>{format(new Date(b.check_out), 'dd MMM yyyy')}</TableCell>
                        <TableCell><Badge variant="outline" className={statusColors[b.status] || ''}>{b.status}</Badge></TableCell>
                        <TableCell className="flex gap-2">
                          <Select value={b.status} onValueChange={v => updateBookingStatus(b.id, v)}><SelectTrigger className="w-[120px] h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="pending">Pending</SelectItem><SelectItem value="confirmed">Confirmed</SelectItem><SelectItem value="cancelled">Cancelled</SelectItem></SelectContent></Select>
                          <Button variant="ghost" size="icon" onClick={() => deleteBooking(b.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody></Table></div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ROOMS TAB */}
          <TabsContent value="rooms" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold">Rooms & Pricing</h2>
              <Button onClick={() => openRoomEdit()} size="sm"><Plus className="w-4 h-4 mr-1" /> Add Room</Button>
            </div>
            <div className="grid gap-4">
              {rooms.map(room => (
                <Card key={room.id}>
                  <CardContent className="p-4 flex flex-col sm:flex-row gap-4 items-start">
                    <div className="w-full sm:w-32 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0 relative group">
                      {room.image_url ? <img src={room.image_url} alt={room.name_en} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-muted-foreground"><Image className="w-8 h-8" /></div>}
                      <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                        <Upload className="w-6 h-6 text-white" />
                        <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && uploadRoomImage(room.id, e.target.files[0])} />
                      </label>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold">{room.name_en} / {room.name_bn}</h3>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" onClick={() => openRoomEdit(room)}><Edit className="w-4 h-4" /></Button>
                          <Button variant="ghost" size="icon" onClick={() => deleteRoom(room.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                        </div>
                      </div>
                      <p className="text-accent font-bold">৳{room.price.toLocaleString()} / night</p>
                      <p className="text-sm text-muted-foreground">{room.description_en}</p>
                      {room.features?.length > 0 && <div className="flex flex-wrap gap-1 mt-2">{room.features.map((f: string, i: number) => <Badge key={i} variant="secondary" className="text-xs">{f}</Badge>)}</div>}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* GALLERY TAB */}
          <TabsContent value="gallery" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold">Gallery ({gallery.length} images)</h2>
              <label>
                <Button size="sm" asChild><span><Plus className="w-4 h-4 mr-1" /> Upload Image</span></Button>
                <input type="file" accept="image/*" multiple className="hidden" onChange={e => { if (e.target.files) Array.from(e.target.files).forEach(uploadGalleryImage); }} />
              </label>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {gallery.map(img => (
                <div key={img.id} className="relative group rounded-lg overflow-hidden aspect-square">
                  <img src={img.image_url} alt={img.title_en || 'Gallery'} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="destructive" size="icon" onClick={() => deleteGalleryImage(img)}><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* REVIEWS TAB */}
          <TabsContent value="reviews" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold">Reviews ({testimonials.length})</h2>
              <Button onClick={() => openReviewEdit()} size="sm"><Plus className="w-4 h-4 mr-1" /> Add Review</Button>
            </div>
            <div className="grid gap-4">
              {testimonials.map(review => (
                <Card key={review.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold">{review.name}</h3>
                          <span className="text-sm text-muted-foreground">{review.location_en}</span>
                          <div className="flex gap-0.5">{[...Array(review.rating)].map((_, i) => <Star key={i} size={12} className="fill-accent text-accent" />)}</div>
                        </div>
                        <p className="text-sm text-muted-foreground">{review.text_en}</p>
                        <p className="text-sm text-muted-foreground mt-1 italic">{review.text_bn}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" onClick={() => openReviewEdit(review)}><Edit className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" onClick={() => deleteReview(review.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* SITE CONTENT TAB */}
          <TabsContent value="content" className="space-y-4">
            <h2 className="text-lg font-bold">Site Content</h2>

            {/* Hero Banner Upload */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">হিরো ব্যানার ছবি</h3>
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className="w-full sm:w-64 h-36 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                    {siteContent.find(c => c.key === 'hero_banner')?.image_url ? (
                      <img src={siteContent.find(c => c.key === 'hero_banner')!.image_url} alt="Hero Banner" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground"><Image className="w-8 h-8" /></div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm text-muted-foreground">ওয়েবসাইটের হিরো সেকশনের ব্যাকগ্রাউন্ড ছবি পরিবর্তন করুন</p>
                    <label>
                      <Button variant="outline" size="sm" asChild><span><Upload className="w-4 h-4 mr-1" /> নতুন ব্যানার আপলোড</span></Button>
                      <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const path = `hero/banner.${file.name.split('.').pop()}`;
                        await supabase.storage.from('media').upload(path, file, { upsert: true });
                        const { data: { publicUrl } } = supabase.storage.from('media').getPublicUrl(path);
                        const urlWithCacheBust = `${publicUrl}?t=${Date.now()}`;
                        // Check if hero_banner key exists
                        const existing = siteContent.find(c => c.key === 'hero_banner');
                        if (existing) {
                          await supabase.from('site_content').update({ image_url: urlWithCacheBust }).eq('id', existing.id);
                        } else {
                          await supabase.from('site_content').insert({ key: 'hero_banner', image_url: urlWithCacheBust, value_en: 'Hero Banner', value_bn: 'হিরো ব্যানার' });
                        }
                        toast({ title: 'ব্যানার আপডেট হয়েছে' });
                        fetchAll();
                      }} />
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-3">
              {siteContent.filter(item => item.key !== 'hero_banner').map(item => (
                <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openContentEdit(item)}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground font-mono">{item.key}</p>
                      <p className="font-medium">{item.value_en}</p>
                      <p className="text-sm text-muted-foreground">{item.value_bn}</p>
                    </div>
                    <Edit className="w-4 h-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Room Dialog */}
      <Dialog open={roomDialog} onOpenChange={setRoomDialog}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingRoom ? 'কটেজ সম্পাদনা' : 'নতুন কটেজ যোগ'}</DialogTitle>
            <DialogDescription>কটেজের তথ্য পূরণ করুন</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {/* Image Upload */}
            <div>
              <Label className="text-sm font-medium">ছবি</Label>
              <label className="mt-1 flex items-center gap-2 cursor-pointer">
                <Button variant="outline" size="sm" asChild><span><Upload className="w-4 h-4 mr-1" /> ছবি আপলোড</span></Button>
                <input type="file" accept="image/*" className="hidden" onChange={e => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setRoomImageFile(file);
                    setRoomImagePreview(URL.createObjectURL(file));
                  }
                }} />
              </label>
              {roomImagePreview && <img src={roomImagePreview} alt="Preview" className="mt-2 w-full h-32 object-cover rounded-lg" />}
            </div>

            {/* Name */}
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs">নাম (বাংলা)</Label><Input value={roomForm.name_bn} onChange={e => setRoomForm({ ...roomForm, name_bn: e.target.value })} /></div>
              <div><Label className="text-xs">Name (English)</Label><Input value={roomForm.name_en} onChange={e => setRoomForm({ ...roomForm, name_en: e.target.value })} /></div>
            </div>

            {/* Type */}
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs">টাইপ (বাংলা)</Label><Input value={roomForm.type_bn} onChange={e => setRoomForm({ ...roomForm, type_bn: e.target.value })} placeholder="কাপল" /></div>
              <div><Label className="text-xs">Type (English)</Label><Input value={roomForm.type_en} onChange={e => setRoomForm({ ...roomForm, type_en: e.target.value })} placeholder="Couple" /></div>
            </div>

            {/* Capacity, Beds, Price, Price Max */}
            <div className="grid grid-cols-4 gap-3">
              <div><Label className="text-xs">ধারণক্ষমতা</Label><Input type="number" value={roomForm.capacity} onChange={e => setRoomForm({ ...roomForm, capacity: e.target.value })} /></div>
              <div><Label className="text-xs">বেড</Label><Input type="number" value={roomForm.beds} onChange={e => setRoomForm({ ...roomForm, beds: e.target.value })} /></div>
              <div><Label className="text-xs">দাম (মিন)</Label><Input type="number" value={roomForm.price} onChange={e => setRoomForm({ ...roomForm, price: e.target.value })} /></div>
              <div><Label className="text-xs">দাম (ম্যাক্স)</Label><Input type="number" value={roomForm.price_max} onChange={e => setRoomForm({ ...roomForm, price_max: e.target.value })} /></div>
            </div>

            {/* Rating, Review Count, Sort Order */}
            <div className="grid grid-cols-3 gap-3">
              <div><Label className="text-xs">রেটিং</Label><Input type="number" step="0.1" value={roomForm.rating} onChange={e => setRoomForm({ ...roomForm, rating: e.target.value })} /></div>
              <div><Label className="text-xs">রিভিউ সংখ্যা</Label><Input type="number" value={roomForm.review_count} onChange={e => setRoomForm({ ...roomForm, review_count: e.target.value })} /></div>
              <div><Label className="text-xs">সর্ট অর্ডার</Label><Input type="number" value={roomForm.sort_order} onChange={e => setRoomForm({ ...roomForm, sort_order: e.target.value })} /></div>
            </div>

            {/* Features Bengali */}
            <div>
              <Label className="text-xs">ফিচার (বাংলা)</Label>
              <div className="flex gap-2 mt-1">
                <Input value={featureBnInput} onChange={e => setFeatureBnInput(e.target.value)} placeholder="ফিচার লিখুন" onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (featureBnInput.trim()) { setRoomForm({ ...roomForm, features_bn: [...roomForm.features_bn, featureBnInput.trim()] }); setFeatureBnInput(''); } } }} />
                <Button type="button" variant="outline" size="icon" onClick={() => { if (featureBnInput.trim()) { setRoomForm({ ...roomForm, features_bn: [...roomForm.features_bn, featureBnInput.trim()] }); setFeatureBnInput(''); } }}><Plus className="w-4 h-4" /></Button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {roomForm.features_bn.map((f, i) => (
                  <Badge key={i} variant="secondary" className="gap-1">{f}<button onClick={() => setRoomForm({ ...roomForm, features_bn: roomForm.features_bn.filter((_, j) => j !== i) })}><X className="w-3 h-3" /></button></Badge>
                ))}
              </div>
            </div>

            {/* Features English */}
            <div>
              <Label className="text-xs">Features (English)</Label>
              <div className="flex gap-2 mt-1">
                <Input value={featureInput} onChange={e => setFeatureInput(e.target.value)} placeholder="Add feature" onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (featureInput.trim()) { setRoomForm({ ...roomForm, features: [...roomForm.features, featureInput.trim()] }); setFeatureInput(''); } } }} />
                <Button type="button" variant="outline" size="icon" onClick={() => { if (featureInput.trim()) { setRoomForm({ ...roomForm, features: [...roomForm.features, featureInput.trim()] }); setFeatureInput(''); } }}><Plus className="w-4 h-4" /></Button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {roomForm.features.map((f, i) => (
                  <Badge key={i} variant="secondary" className="gap-1">{f}<button onClick={() => setRoomForm({ ...roomForm, features: roomForm.features.filter((_, j) => j !== i) })}><X className="w-3 h-3" /></button></Badge>
                ))}
              </div>
            </div>

            {/* Active Toggle */}
            <div className="flex items-center gap-3">
              <Switch checked={roomForm.is_active} onCheckedChange={v => setRoomForm({ ...roomForm, is_active: v })} />
              <Label>সক্রিয়</Label>
            </div>

            <Button onClick={saveRoom} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              <Save className="w-4 h-4 mr-2" /> {editingRoom ? 'আপডেট করুন' : 'যোগ করুন'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Review Dialog */}
      <Dialog open={reviewDialog} onOpenChange={setReviewDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>{editingReview ? 'Edit Review' : 'Add Review'}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Reviewer Name" value={reviewForm.name} onChange={e => setReviewForm({ ...reviewForm, name: e.target.value })} />
            <Input placeholder="Location (English)" value={reviewForm.location_en} onChange={e => setReviewForm({ ...reviewForm, location_en: e.target.value })} />
            <Input placeholder="লোকেশন (বাংলা)" value={reviewForm.location_bn} onChange={e => setReviewForm({ ...reviewForm, location_bn: e.target.value })} />
            <textarea className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px]" placeholder="Review text (English)" value={reviewForm.text_en} onChange={e => setReviewForm({ ...reviewForm, text_en: e.target.value })} />
            <textarea className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px]" placeholder="রিভিউ (বাংলা)" value={reviewForm.text_bn} onChange={e => setReviewForm({ ...reviewForm, text_bn: e.target.value })} />
            <Select value={reviewForm.rating} onValueChange={v => setReviewForm({ ...reviewForm, rating: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{[5,4,3,2,1].map(n => <SelectItem key={n} value={String(n)}>{n} Stars</SelectItem>)}</SelectContent></Select>
            <Button onClick={saveReview} className="w-full">{editingReview ? 'Update' : 'Add'} Review</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Content Dialog */}
      <Dialog open={contentDialog} onOpenChange={setContentDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Edit: {editingContent?.key}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><label className="text-sm font-medium">English</label><Input value={contentForm.value_en} onChange={e => setContentForm({ ...contentForm, value_en: e.target.value })} /></div>
            <div><label className="text-sm font-medium">বাংলা</label><Input value={contentForm.value_bn} onChange={e => setContentForm({ ...contentForm, value_bn: e.target.value })} /></div>
            <Button onClick={saveContent} className="w-full">Save</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;
