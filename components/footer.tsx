import Link from "next/link";
import { Cat, Instagram, Music, Pin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Cat className="w-8 h-8 text-coral-400" />
              <span className="font-bold text-xl">Lena's Cat Blog</span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              A whimsical corner of the internet dedicated to cat adventures, care tips, 
              and the chaotic joy of living with feline overlords.
            </p>
          </div>

          {/* Stay Connected */}
          <div>
            <h3 className="font-bold text-lg mb-4">Stay Connected</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Follow our daily cat chaos on social media! Find us on Instagram @LenasCatBlog 
              for photos that didn't make the blog, TikTok for videos of Biscuit's latest mishaps, 
              and Pinterest for all the cat aesthetic inspiration you could ever need.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/lenascatblog"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-coral-500 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://tiktok.com/@lenascatblog"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-coral-500 rounded-full flex items-center justify-center transition-colors"
                aria-label="TikTok"
              >
                <Music className="w-5 h-5" />
              </a>
              <a
                href="https://pinterest.com/lenascatblog"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-700 hover:bg-coral-500 rounded-full flex items-center justify-center transition-colors"
                aria-label="Pinterest"
              >
                <Pin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Get in Touch</h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              Have a question or want to collaborate? Drop me a line at{" "}
              <a
                href="mailto:hello@lenascatblog.com"
                className="text-coral-400 hover:text-coral-300 transition-colors"
              >
                hello@lenascatblog.com
              </a>
            </p>
            <p className="text-gray-500 text-sm italic">
              I read every message (response time depends on how cooperative the cats are being).
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 Lena's Cat Blog. Made with ❤️ and a lot of cat hair.
          </p>
          <div className="flex gap-6">
            <Link href="/blog" className="text-gray-400 hover:text-coral-400 transition-colors text-sm">
              Blog
            </Link>
            <a href="#" className="text-gray-400 hover:text-coral-400 transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-coral-400 transition-colors text-sm">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
