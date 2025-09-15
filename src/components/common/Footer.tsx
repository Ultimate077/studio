import { Facebook, Instagram, MessageCircle } from "lucide-react";

const TikTokIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M12.52.02c1.31-.02 2.61-.01 3.91-.02.08 0 .14.02.2.04.1.04.18.08.26.13.08.06.15.12.21.2.06.08.1.17.14.26.02.06.04.12.05.18.01.06.02.12.02.18s-.01.12-.02.18c-.01.06-.02.12-.04.18l-.05.15c-.02.05-.04.1-.07.14-.02.04-.05.08-.08.11l-.09.11c-.04.04-.08.08-.12.11s-.09.06-.14.08c-.05.02-.1.04-.16.05s-.12.02-.18.02c-1.18.01-2.35.01-3.53.01v11.53c0 .53-.21 1.04-.59 1.41-.37.38-.88.59-1.41.59H8.25c-.53 0-1.04-.21-1.41-.59-.38-.37-.59-.88-.59-1.41v-3.3c0-.53-.21-1.04-.59-1.41-.37-.38-.88-.59-1.41-.59H1.5c-.53 0-1.04-.21-1.41-.59C.05 14.88 0 14.37 0 13.84V8.71c0-.53.21-1.04.59-1.41C.96 6.92 1.47 6.7 2 6.7h1.63c.53 0 1.04.21 1.41.59.38.37.59.88.59 1.41v3.3c0 .53.21 1.04.59 1.41.37.38.88.59 1.41.59h.28V.59C7.9.21 8.41 0 8.94 0h3.58z"/>
    </svg>
);


const Footer = () => {
  return (
    <footer className="w-full border-t bg-card">
      <div className="container mx-auto py-6 px-4 md:px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Raffia City Pageant Showcase. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-muted-foreground hover:text-primary transition-colors">
                <TikTokIcon />
            </a>
            <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-muted-foreground hover:text-primary transition-colors">
                <MessageCircle className="h-6 w-6" />
            </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
