import { Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { APP_NAME, APP_TAGLINE } from "../../config";

interface HeaderProps {
  compact?: boolean;
}

export function Header({ compact = false }: HeaderProps) {
  return (
    <header className="bg-navy-950 border-b border-navy-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-md bg-gold-500 flex items-center justify-center">
            <Shield className="w-4 h-4 text-navy-950" />
          </div>
          <span className="font-bold text-white text-sm">{APP_NAME}</span>
          {!compact && (
            <span className="hidden sm:inline text-navy-400 text-xs ml-1">— {APP_TAGLINE}</span>
          )}
        </Link>
        <nav className="flex items-center gap-3">
          <Link
            to="/app"
            className="text-xs font-medium text-navy-300 hover:text-white transition-colors"
          >
            Workspace
          </Link>
        </nav>
      </div>
    </header>
  );
}
