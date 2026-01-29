// BackgroundUploader.jsx - Background image upload and configuration
import React, { useRef } from 'react';
import { Image, Upload, X, Maximize, Minimize } from 'lucide-react';

const FIT_OPTIONS = [
  { value: 'contain', label: 'Contain', icon: Minimize },
  { value: 'cover', label: 'Cover', icon: Maximize },
  { value: 'stretch', label: 'Stretch', icon: Maximize },
  { value: 'tile', label: 'Tile', icon: Image }
];

export default function BackgroundUploader({
  backgroundImage,
  backgroundOpacity = 0.3,
  backgroundFit = 'contain',
  onImageChange,
  onOpacityChange,
  onFitChange,
  onClear,
  darkMode = false
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'].includes(file.type)) {
      alert('Please upload PNG, JPG, SVG, or WebP images.');
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be smaller than 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      onImageChange(event.target.result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const input = fileInputRef.current;
      const dt = new DataTransfer();
      dt.items.add(file);
      input.files = dt.files;
      handleFileChange({ target: input });
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const bgColor = darkMode ? '#1e293b' : '#ffffff';
  const textColor = darkMode ? '#e5e7eb' : '#111827';
  const borderColor = darkMode ? '#334155' : '#e5e7eb';
  const accentColor = darkMode ? '#3b82f6' : '#2563eb';

  const labelStyle = {
    display: 'block',
    fontSize: '11px',
    fontWeight: '500',
    color: darkMode ? '#94a3b8' : '#64748b',
    marginBottom: '4px'
  };

  return (
    <div style={{
      padding: '12px',
      backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
      borderRadius: '8px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
        <Image size={16} color={accentColor} />
        <span style={{ fontSize: '13px', fontWeight: '500', color: textColor }}>
          Canvas Background
        </span>
      </div>

      {!backgroundImage ? (
        // Upload area
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: `2px dashed ${borderColor}`,
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'border-color 0.2s',
            backgroundColor: darkMode ? '#1e293b' : '#ffffff'
          }}
        >
          <Upload size={24} color={darkMode ? '#64748b' : '#94a3b8'} style={{ marginBottom: '8px' }} />
          <p style={{ margin: 0, fontSize: '12px', color: darkMode ? '#94a3b8' : '#64748b' }}>
            Drop image or click to upload
          </p>
          <p style={{ margin: '4px 0 0', fontSize: '10px', color: darkMode ? '#64748b' : '#94a3b8' }}>
            PNG, JPG, SVG (max 5MB)
          </p>
        </div>
      ) : (
        // Image preview and controls
        <div>
          {/* Preview */}
          <div style={{
            position: 'relative',
            marginBottom: '12px',
            borderRadius: '6px',
            overflow: 'hidden',
            backgroundColor: darkMode ? '#1e293b' : '#e5e7eb'
          }}>
            <img
              src={backgroundImage}
              alt="Background"
              style={{
                width: '100%',
                height: '80px',
                objectFit: 'cover',
                opacity: backgroundOpacity
              }}
            />
            <button
              onClick={onClear}
              style={{
                position: 'absolute',
                top: '4px',
                right: '4px',
                width: '24px',
                height: '24px',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: 'rgba(0,0,0,0.6)',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={14} />
            </button>
          </div>

          {/* Opacity slider */}
          <div style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <label style={labelStyle}>Opacity</label>
              <span style={{ fontSize: '11px', color: darkMode ? '#94a3b8' : '#64748b' }}>
                {Math.round(backgroundOpacity * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0.05"
              max="1"
              step="0.05"
              value={backgroundOpacity}
              onChange={(e) => onOpacityChange(parseFloat(e.target.value))}
              style={{
                width: '100%',
                height: '4px',
                borderRadius: '2px',
                appearance: 'none',
                backgroundColor: borderColor,
                cursor: 'pointer'
              }}
            />
          </div>

          {/* Fit options */}
          <div>
            <label style={labelStyle}>Fit Mode</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px' }}>
              {FIT_OPTIONS.map(option => {
                const Icon = option.icon;
                const isActive = backgroundFit === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => onFitChange(option.value)}
                    style={{
                      padding: '6px 4px',
                      border: `1px solid ${isActive ? accentColor : borderColor}`,
                      borderRadius: '4px',
                      backgroundColor: isActive ? (darkMode ? '#1e3a5f' : '#dbeafe') : 'transparent',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '2px'
                    }}
                  >
                    <Icon size={12} color={isActive ? accentColor : textColor} />
                    <span style={{
                      fontSize: '9px',
                      color: isActive ? accentColor : textColor
                    }}>
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Change image button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            style={{
              width: '100%',
              marginTop: '12px',
              padding: '6px',
              border: `1px solid ${borderColor}`,
              borderRadius: '4px',
              backgroundColor: 'transparent',
              color: textColor,
              fontSize: '11px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px'
            }}
          >
            <Upload size={12} />
            Change Image
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
    </div>
  );
}
