import { motion } from "framer-motion";
import { MapPin, Building2, Clock, ArrowRight } from "lucide-react";

export interface InternshipCardProps {
  title: string;
  company: string;
  location: string;
  duration: string;
  stipend: string;
  onApply: () => void;
}

const InternshipCard = ({
  title,
  company,
  location,
  duration,
  stipend,
  onApply,
}: InternshipCardProps) => {
  return (
    <div className="flip-card h-64">
      <div className="flip-card-inner relative w-full h-full">
        {/* Front */}
        <div className="flip-card-front absolute inset-0 glass neon-border rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground mb-2">
              {title}
            </h3>
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
              <Building2 className="w-3.5 h-3.5 text-neon" />
              <span>{company}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin className="w-3.5 h-3.5 text-neon" />
              <span>{location}</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Hover to see details →
          </p>
        </div>

        {/* Back */}
        <div className="flip-card-back absolute inset-0 glass neon-border rounded-xl p-6 flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold neon-text">
              {title}
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-3.5 h-3.5 text-neon" />
                <span>{duration}</span>
              </div>
              <div className="text-foreground font-medium">
                ₹{stipend}/month
              </div>
            </div>
          </div>
          <motion.button
            onClick={onApply}
            whileTap={{ scale: 0.95 }}
            className="neon-button rounded-lg py-2 text-xs flex items-center justify-center gap-2"
          >
            Apply Now <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default InternshipCard;
