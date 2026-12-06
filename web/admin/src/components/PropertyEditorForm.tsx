'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  AppButton,
  AppCard,
  AppInput,
  AppSelect,
  AppTextarea,
  SelectItem,
  notify,
  type PGAvailability,
  type PGModel,
  type PGType,
  type PGVerificationStatus,
} from '@pgcity/shared';
import { ArrowLeft, Save } from 'lucide-react';

interface PropertyEditorFormProps {
  mode: 'create' | 'edit';
  initialData?: PGModel;
}

export function PropertyEditorForm({ mode, initialData }: PropertyEditorFormProps) {
  const router = useRouter();
  const [saving, setSaving] = React.useState(false);

  const [name, setName] = React.useState(initialData?.name ?? '');
  const [type, setType] = React.useState<PGType>(initialData?.type ?? 'coLiving');
  const [description, setDescription] = React.useState(initialData?.description ?? '');
  const [monthlyRent, setMonthlyRent] = React.useState(String(initialData?.monthlyRent ?? 9500));
  const [securityDeposit, setSecurityDeposit] = React.useState(String(initialData?.securityDeposit ?? 10000));
  const [sharingType, setSharingType] = React.useState(initialData?.sharingType ?? '2 & 3 Sharing');
  const [minimumStay, setMinimumStay] = React.useState(initialData?.minimumStay ?? '3 Months');
  const [foodOption, setFoodOption] = React.useState(initialData?.foodOption ?? '3 Meals Included (Pure Veg)');
  const [electricityOption, setElectricityOption] = React.useState(
    initialData?.electricityOption ?? 'Separate Meter (₹8/unit)'
  );
  const [address, setAddress] = React.useState(initialData?.address ?? '');
  const [locality, setLocality] = React.useState(initialData?.locality ?? 'Navrangpura');
  const [city, setCity] = React.useState(initialData?.city ?? 'Ahmedabad');
  const [latitude, setLatitude] = React.useState(String(initialData?.latitude ?? 23.0372));
  const [longitude, setLongitude] = React.useState(String(initialData?.longitude ?? 72.5531));
  const [distanceKm, setDistanceKm] = React.useState(String(initialData?.distanceKm ?? 1.2));
  const [contactNumber, setContactNumber] = React.useState(initialData?.contactNumber ?? '+91 98765 00000');
  const [availability, setAvailability] = React.useState<PGAvailability>(initialData?.availability ?? 'available');
  const [verificationStatus, setVerificationStatus] = React.useState<PGVerificationStatus>(
    initialData?.verificationStatus ?? 'published'
  );
  const [isVerified, setIsVerified] = React.useState(initialData?.isVerified ?? true);
  const [photosText, setPhotosText] = React.useState(
    (
      initialData?.photos ?? [
        'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80',
      ]
    ).join('\n')
  );
  const [amenitiesText, setAmenitiesText] = React.useState(
    (initialData?.amenities ?? ['Wi-Fi', 'AC', 'Food', 'Laundry', 'CCTV']).join(', ')
  );
  const [rulesText, setRulesText] = React.useState(
    (initialData?.rules ?? ['10:30 PM gate check-in', 'Zero smoking or alcohol inside rooms']).join('\n')
  );
  const [youtubeTitle, setYoutubeTitle] = React.useState(
    initialData?.youtubeVideoTitle ?? 'Verified Room & Kitchen Walkthrough'
  );
  const [youtubeId, setYoutubeId] = React.useState(initialData?.youtubeVideoId ?? 'dQw4w9WgXcQ');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: name.trim(),
      type,
      description: description.trim(),
      monthlyRent: Number(monthlyRent),
      securityDeposit: Number(securityDeposit),
      sharingType: sharingType.trim(),
      minimumStay: minimumStay.trim(),
      foodOption: foodOption.trim(),
      electricityOption: electricityOption.trim(),
      address: address.trim(),
      locality: locality.trim(),
      city: city.trim(),
      latitude: Number(latitude),
      longitude: Number(longitude),
      distanceKm: Number(distanceKm),
      contactNumber: contactNumber.trim(),
      isVerified,
      availability,
      verificationStatus,
      photos: photosText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      amenities: amenitiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      rules: rulesText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      nearbyLandmarks: initialData?.nearbyLandmarks ?? [{ name: `${locality} Transit Hub`, distance: '450 m' }],
      virtualTourScenes: initialData?.virtualTourScenes ?? [],
      youtubeVideoTitle: youtubeTitle.trim(),
      youtubeVideoId: youtubeId.trim(),
    };

    try {
      const endpoint = mode === 'create' ? '/api/pgs' : `/api/pgs/${initialData?.id}`;
      const method = mode === 'create' ? 'POST' : 'PATCH';
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { data?: PGModel; error?: string };
      if (!res.ok || !json.data) {
        throw new Error(json.error || 'Failed to save residence');
      }
      notify.success(
        mode === 'create' ? 'PG Published to PostgreSQL' : 'PG Updated',
        `${json.data.name} saved and synced across LandingWebSite & WebPortal.`
      );
      router.push('/properties');
      router.refresh();
    } catch (err) {
      notify.error('Validation / Save Failed', err instanceof Error ? err.message : 'Check inputs');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppCard className="p-6">
      <form noValidate onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <AppInput label="Property Name" value={name} onValueChange={setName} isRequired />
          </div>
          <AppSelect
            label="Category"
            selectedKeys={new Set([type])}
            onSelectionChange={(keys) => {
              const v = Array.from(keys)[0] as PGType | undefined;
              if (v) setType(v);
            }}
          >
            <SelectItem key="girls">Girls PG</SelectItem>
            <SelectItem key="boys">Boys PG</SelectItem>
            <SelectItem key="coLiving">Co-Living</SelectItem>
          </AppSelect>

          <AppInput
            label="Monthly Rent (₹)"
            type="number"
            min={2000}
            value={monthlyRent}
            onValueChange={setMonthlyRent}
            isRequired
          />
          <AppInput
            label="Security Deposit (₹)"
            type="number"
            min={0}
            value={securityDeposit}
            onValueChange={setSecurityDeposit}
            isRequired
          />
          <AppInput
            label="Sharing Options"
            value={sharingType}
            onValueChange={setSharingType}
            isRequired
          />

          <AppSelect
            label="Availability"
            selectedKeys={new Set([availability])}
            onSelectionChange={(keys) => {
              const v = Array.from(keys)[0] as PGAvailability | undefined;
              if (v) setAvailability(v);
            }}
          >
            <SelectItem key="available">Available</SelectItem>
            <SelectItem key="limited">Limited Beds</SelectItem>
            <SelectItem key="full">Full</SelectItem>
          </AppSelect>

          <AppSelect
            label="Workflow Publication Status"
            selectedKeys={new Set([verificationStatus])}
            onSelectionChange={(keys) => {
              const v = Array.from(keys)[0] as PGVerificationStatus | undefined;
              if (v) setVerificationStatus(v);
            }}
          >
            <SelectItem key="draft">Draft</SelectItem>
            <SelectItem key="pendingVerification">Pending Verification</SelectItem>
            <SelectItem key="verified">Verified</SelectItem>
            <SelectItem key="published">Published (Live in Catalog)</SelectItem>
            <SelectItem key="suspended">Suspended</SelectItem>
            <SelectItem key="archived">Archived</SelectItem>
          </AppSelect>

          <AppSelect
            label="Physical Warden Badge"
            selectedKeys={new Set([isVerified ? 'yes' : 'no'])}
            onSelectionChange={(keys) => setIsVerified(Array.from(keys)[0] === 'yes')}
          >
            <SelectItem key="yes">Warden Physically Verified</SelectItem>
            <SelectItem key="no">Unverified</SelectItem>
          </AppSelect>
        </div>

        <AppTextarea
          label="Detailed Description"
          value={description}
          onValueChange={setDescription}
          isRequired
          minRows={3}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <AppInput label="Street Address" value={address} onValueChange={setAddress} isRequired />
          </div>
          <AppInput label="Locality Zone" value={locality} onValueChange={setLocality} isRequired />
          <AppInput label="City" value={city} onValueChange={setCity} isRequired />
          <AppInput label="Warden Phone" value={contactNumber} onValueChange={setContactNumber} isRequired />
          <AppInput label="Distance to Hub (km)" type="number" step="0.1" value={distanceKm} onValueChange={setDistanceKm} />
          <AppInput label="Latitude" type="number" step="0.0001" value={latitude} onValueChange={setLatitude} />
          <AppInput label="Longitude" type="number" step="0.0001" value={longitude} onValueChange={setLongitude} />
          <AppInput label="Minimum Stay" value={minimumStay} onValueChange={setMinimumStay} />
          <AppInput label="Food / Tiffin Plan" value={foodOption} onValueChange={setFoodOption} />
          <AppInput label="Electricity Policy" value={electricityOption} onValueChange={setElectricityOption} />
          <AppInput label="Walkthrough Video ID" value={youtubeId} onValueChange={setYoutubeId} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AppTextarea
            label="Photo URLs (one per line)"
            value={photosText}
            onValueChange={setPhotosText}
            minRows={3}
            isRequired
          />
          <AppTextarea
            label="House Rules (one per line)"
            value={rulesText}
            onValueChange={setRulesText}
            minRows={3}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AppInput
            label="Amenities (comma-separated)"
            value={amenitiesText}
            onValueChange={setAmenitiesText}
          />
          <AppInput
            label="Video Tour Title"
            value={youtubeTitle}
            onValueChange={setYoutubeTitle}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--app-glass-border)]">
          <AppButton variant="bordered" startContent={<ArrowLeft className="w-4 h-4" />} onPress={() => router.push('/properties')}>
            Back to Inventory
          </AppButton>
          <AppButton type="submit" color="primary" isLoading={saving} startContent={<Save className="w-4 h-4" />}>
            {mode === 'create' ? 'Create & Sync Property' : 'Save Property Updates'}
          </AppButton>
        </div>
      </form>
    </AppCard>
  );
}
