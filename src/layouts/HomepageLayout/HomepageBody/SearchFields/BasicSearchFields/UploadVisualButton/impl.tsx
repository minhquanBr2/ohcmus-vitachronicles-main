'use client';
import { useHomepage } from '@contexts';
import './styles.sass';
import { BaseComponentProps } from 'types';

export function UploadVisualButton({ className, style }: BaseComponentProps) {
  const { uploadImage } = useHomepage(); 
  return (
    <label
      className={`upload-visual-button ${className || ''}`}
      style={style}
      htmlFor="upload-photo"
    >
      <div className='upload-visual-button__content'>
        <svg width="25" height="26" viewBox="0 0 25 26" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clip-path="url(#clip0_390_12941)">
            <path d="M19.2857 22.7143H3.28571V6.71429H13.5714V4.42857H3.28571C2.02857 4.42857 1 5.45714 1 6.71429V22.7143C1 23.9714 2.02857 25 3.28571 25H19.2857C20.5429 25 21.5714 23.9714 21.5714 22.7143V12.4286H19.2857V22.7143ZM10.3829 19.0914L8.14286 16.3943L5 20.4286H17.5714L13.5257 15.0457L10.3829 19.0914ZM21.5714 4.42857V1H19.2857V4.42857H15.8571C15.8686 4.44 15.8571 6.71429 15.8571 6.71429H19.2857V10.1314C19.2971 10.1429 21.5714 10.1314 21.5714 10.1314V6.71429H25V4.42857H21.5714Z" fill="#323232" />
          </g>
          <defs>
            <clipPath id="clip0_390_12941">
              <rect width="24.91" height="24.91" fill="white" transform="translate(0.0898438 0.544922)" />
            </clipPath>
          </defs>
        </svg>

        <input id='upload-photo' name="upload-photo" type='file'
          onChange={uploadImage}
          accept="image/*" />
      </div>
    </label>
  );
}
