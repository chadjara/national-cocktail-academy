import { ExternalLink } from "lucide-react";

import { getCocktail } from "~/content";
import { drinkPhotos, scenePhotos, type PhotoCredit } from "~/content/photos";
import { Heading, ICON_STROKE, TextLink } from "~/design-system";

function External({ href, children }: { href: string; children: string }) {
  return (
    <TextLink href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ExternalLink
        aria-hidden
        size={13}
        strokeWidth={ICON_STROKE}
        className="ml-0.5 inline align-[-2px]"
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </TextLink>
  );
}

function CreditRow({ subject, photo }: { subject: string; photo: PhotoCredit }) {
  return (
    <li className="flex flex-col gap-0.5 py-1.5">
      <span className="text-base font-medium text-ink">{subject}</span>
      <span className="text-sm text-ink-muted">
        “{photo.title}” by {photo.author} ·{" "}
        <External href={photo.sourceUrl}>{photo.source}</External> ·{" "}
        {photo.licenseUrl ? (
          <External href={photo.licenseUrl}>{photo.license}</External>
        ) : (
          photo.license
        )}
      </span>
    </li>
  );
}

/** Every photo in the app with its author, source and license, as the licenses require. */
export function CreditsList() {
  return (
    <div className="flex max-w-80 flex-col gap-4">
      <p className="text-lg text-ink-muted">
        The drinks are illustrations made for this app, each from its own recipe. The photos below
        are used under the licenses shown, and some are cropped and resized.
      </p>
      {drinkPhotos.length > 0 && (
        <Credits
          id="drink-photos"
          title="Drink photos"
          photos={drinkPhotos}
          subject={(photo) => getCocktail(photo.id)?.name ?? photo.id}
        />
      )}
      <Credits
        id="scene-photos"
        title="Photos"
        photos={scenePhotos}
        subject={(photo) => photo.alt}
      />
    </div>
  );
}

function Credits<P extends PhotoCredit>({
  id,
  title,
  photos,
  subject,
}: {
  id: string;
  title: string;
  photos: readonly P[];
  subject: (photo: P) => string;
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-0.5">
      <Heading as="h2" size="lg" id={id}>
        {title}
      </Heading>
      <ul aria-labelledby={id} className="flex flex-col divide-y divide-line">
        {photos.map((photo) => (
          <CreditRow key={photo.id} subject={subject(photo)} photo={photo} />
        ))}
      </ul>
    </section>
  );
}
