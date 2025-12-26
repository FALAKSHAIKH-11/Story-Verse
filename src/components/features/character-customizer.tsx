"use client";

import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { CharacterBody, KnightOutfit, WizardHat, Goggles } from "@/components/character";

const outfits = [
    { id: 'none', label: 'Adventurer' },
    { id: 'knight', label: 'Knight' },
];

const accessories = [
    { id: 'none', label: 'None' },
    { id: 'wizard-hat', label: 'Wizard Hat' },
    { id: 'goggles', label: 'Goggles' },
];


export function CharacterCustomizer() {
  const [outfit, setOutfit] = useState("none");
  const [accessory, setAccessory] = useState("none");

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
      <div className="md:col-span-1 flex flex-col gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 font-headline">Outfit</h3>
          <RadioGroup value={outfit} onValueChange={setOutfit} className="gap-2">
            {outfits.map(item => (
                <Label key={item.id} htmlFor={`outfit-${item.id}`} className="flex items-center gap-3 rounded-md border p-3 hover:bg-accent has-[[data-state=checked]]:bg-accent">
                    <RadioGroupItem value={item.id} id={`outfit-${item.id}`} />
                    <span>{item.label}</span>
                </Label>
            ))}
          </RadioGroup>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3 font-headline">Accessory</h3>
          <RadioGroup value={accessory} onValueChange={setAccessory} className="gap-2">
             {accessories.map(item => (
                <Label key={item.id} htmlFor={`acc-${item.id}`} className="flex items-center gap-3 rounded-md border p-3 hover:bg-accent has-[[data-state=checked]]:bg-accent">
                    <RadioGroupItem value={item.id} id={`acc-${item.id}`} />
                    <span>{item.label}</span>
                </Label>
            ))}
          </RadioGroup>
        </div>
      </div>
      <div className="md:col-span-2">
        <Card className="bg-secondary/30 aspect-square w-full h-full flex items-center justify-center p-4">
            <div className="relative w-48 h-64 md:w-64 md:h-80">
                <CharacterBody />
                {outfit === 'knight' && <KnightOutfit />}
                {accessory === 'wizard-hat' && <WizardHat />}
                {accessory === 'goggles' && <Goggles />}
            </div>
        </Card>
      </div>
    </div>
  );
}
