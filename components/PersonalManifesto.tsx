'use client'

import Image from 'next/image'

interface PersonalManifestoProps {
  imageUrl?: string
  showImage?: boolean
}

export function PersonalManifesto({ imageUrl, showImage = true }: PersonalManifestoProps) {
  return (
    <section className="py-section bg-gradient-editorial">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Manifesto Text */}
          <div className="space-y-6">
            <div className="card-editorial border-l-4 border-editorial-accent">
              <div className="space-y-6">
                <p className="text-lg text-editorial-text leading-relaxed">
                  I'm someone who sees a broken system and immediately makes it my problem. Not heroically—more like I notice the gap and can't stop thinking about it until we close it. My friends call it obsession. I call it being functional.
                </p>
                <p className="text-lg text-editorial-text leading-relaxed">
                  I think spreadsheets are beautiful. I also think education should be free. These have nothing to do with each other and everything to do with how I'm wired: finding order in chaos, spotting inefficiency, refusing to accept that things can't be better.
                </p>
                <p className="text-lg text-editorial-text leading-relaxed">
                  Fair warning: I disappear into problems. Three days into a model, I emerge with seventeen new questions and an expectation that you care as much as I do. It's a flaw and a feature.
                </p>
              </div>
            </div>
          </div>

          {/* Headshot */}
          {showImage && imageUrl && (
            <div className="hidden lg:flex justify-center">
              <div className="relative w-full max-w-sm aspect-square rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={imageUrl}
                  alt="Musharraf Shaik"
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
