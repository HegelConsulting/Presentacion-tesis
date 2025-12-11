import React, { useState } from 'react';

interface UniandesLogoProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Component for displaying Universidad de los Andes logo
 * Logo file location: public/logo-uniandes.png (or .jpg)
 */
export const UniandesLogo: React.FC<UniandesLogoProps> = ({ 
  size = 60, 
  className = '', 
  style = {} 
}) => {
  const [hasError, setHasError] = useState(false);
  const [imageSrc, setImageSrc] = useState('/logo-uniandes.png');

  // Try .png first, fallback to .jpg if .png fails
  const handleError = () => {
    if (imageSrc === '/logo-uniandes.png') {
      setImageSrc('/logo-uniandes.jpg');
    } else {
      setHasError(true);
    }
  };

  if (hasError) {
    // Fallback placeholder when logo is not found
    return (
      <div 
        className={`flex items-center justify-center ${className}`}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: 'rgba(0,0,0,0.05)',
          borderRadius: '4px',
          fontSize: `${size * 0.4}px`,
          fontWeight: 'bold',
          color: 'rgba(0,0,0,0.3)',
          ...style
        }}
        title="Logo Universidad de los Andes"
      >
        UA
      </div>
    );
  }

  return (
    <img 
      src={imageSrc} 
      alt="Universidad de los Andes"
      width={size}
      height={size}
      className={className}
      style={{
        objectFit: 'contain',
        ...style
      }}
      onError={handleError}
      onLoad={() => {
        setHasError(false);
      }}
    />
  );
};

