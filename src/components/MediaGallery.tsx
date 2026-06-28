import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Play, Image as ImageIcon } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";

interface MediaItem {
  id: string;
  type: 'video' | 'image';
  url: string;
  title: string;
}

interface MediaGalleryProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  items: MediaItem[];
}

export const MediaGallery = ({ isOpen, onOpenChange, items }: MediaGalleryProps) => {
  const [selectedItem, setSelectedItem] = React.useState<MediaItem | null>(null);

  React.useEffect(() => {
    if (items.length > 0 && !selectedItem) {
      setSelectedItem(items[0]);
    }
  }, [items, selectedItem]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl w-[95vw] h-[85vh] p-0 overflow-hidden flex flex-col sm:flex-row">
        <div className="flex-1 bg-black flex flex-col relative">
          <DialogHeader className="p-4 absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent">
            <DialogTitle className="text-white flex items-center gap-2">
              {selectedItem?.type === 'video' ? <Play className="w-5 h-5 fill-primary text-primary" /> : <ImageIcon className="w-5 h-5 text-primary" />}
              {selectedItem?.title || "Portfolio Media"}
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 flex items-center justify-center p-4 pt-16">
            {selectedItem?.type === 'video' && selectedItem.url ? (
              <div className="w-full h-full flex items-center justify-center">
                <div className="relative w-full aspect-video rounded-xl overflow-hidden group">
                  {selectedItem.url && (selectedItem.url.startsWith('data:video') || selectedItem.url.endsWith('.mp4')) ? (
                    <video 
                      src={selectedItem.url} 
                      controls 
                      autoPlay 
                      muted
                      playsInline
                      className="w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <>
                      <img 
                        src={selectedItem.url} 
                        alt={selectedItem.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                          <Play className="w-10 h-10 text-white fill-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 text-center">
                        <p className="text-white/60 text-sm italic">Video Playback Simulated</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <img 
                src={selectedItem?.url} 
                alt={selectedItem?.title}
                loading="lazy"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            )}
          </div>
        </div>

        <div className="w-full sm:w-72 bg-muted/30 border-l flex flex-col h-1/3 sm:h-full">
          <div className="p-4 border-b">
            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Gallery</h3>
          </div>
          <ScrollArea className="flex-1 p-2">
            <div className="grid grid-cols-3 sm:grid-cols-1 gap-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`relative aspect-square sm:aspect-video rounded-md overflow-hidden transition-all border-2 ${
                    selectedItem?.id === item.id ? 'border-primary ring-2 ring-primary/20' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  {item.type === 'video' && item.url ? (
                    <video 
                      src={item.url} 
                      muted 
                      playsInline 
                      className="w-full h-full object-cover"
                      onMouseEnter={(e) => {
                        const playPromise = e.currentTarget.play();
                        if (playPromise !== undefined) {
                          playPromise.catch(() => {});
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 0;
                      }}
                    />
                  ) : (
                    <img src={item.url} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    {item.type === 'video' ? <Play className="w-4 h-4 text-white fill-white" /> : <ImageIcon className="w-4 h-4 text-white" />}
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
};