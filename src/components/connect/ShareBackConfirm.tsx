'use client';

import ProfileImage from '@/assets/images/profile.png';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { type ProfileData } from '@/types/profile';
import Image from 'next/image';

interface ShareBackConfirmProps {
  profile: ProfileData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

const ShareBackConfirm = ({ profile, open, onOpenChange, onConfirm }: ShareBackConfirmProps) => {
  // Names can contain literal "\n"; show them on one line here
  const name = profile.name?.replace(/\\n|\n/g, ' ').trim() || 'this contact';

  const handleYes = () => {
    onOpenChange(false);
    onConfirm();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-32px)] max-w-[340px] rounded-2xl bg-white p-6 text-black">
        <DialogHeader className="items-center space-y-3 text-center sm:text-center">
          <Image
            src={profile.profile_image || ProfileImage}
            alt=""
            width={72}
            height={72}
            className="h-[72px] w-[72px] rounded-full object-cover"
          />
          <DialogTitle className="text-lg font-semibold leading-snug">
            Share your info back with {name}?
          </DialogTitle>
          <DialogDescription className="text-sm text-black/60">
            Send your details so they can stay in touch with you.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <Button type="button" variant="outline" className="h-11 rounded-xl" onClick={() => onOpenChange(false)}>
            Not now
          </Button>
          <Button
            type="button"
            className="h-11 rounded-xl"
            style={{
              backgroundColor: profile.button_color || '#000000',
              color: profile.icon_color || '#FFFFFF',
            }}
            onClick={handleYes}
          >
            Yes, share
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShareBackConfirm;