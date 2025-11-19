import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

interface ProductCardProps {
  title: string;
  image: string;
  description: string;
  badge?: string;
  linkTo?: string;
}

const ProductCard = ({ title, image, description, badge, linkTo }: ProductCardProps) => {
  const cardContent = (
    <Card className="overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 hover:scale-105 bg-gradient-card border-border cursor-pointer">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        {badge && (
          <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground shadow-md">
            {badge}
          </Badge>
        )}
      </div>
      <CardContent className="p-6">
        <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );

  if (linkTo) {
    return (
      <Link to={linkTo} className="block">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};

export default ProductCard;
