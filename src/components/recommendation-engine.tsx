"use client";

import { useEffect, useMemo, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import Image from "next/image";
import { Bot, Sparkles, Loader2, ShoppingCart } from "lucide-react";

import { getRecommendations } from "@/actions/get-recommendations";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const mockBrowsingHistory = [
  { id: "led-strip-lights", name: "LED Strip Lights" },
  { id: "smart-plug", name: "Smart Wi-Fi Plug" },
  { id: "dimmer-switch", name: "Wall Dimmer Switch" },
];

const mockPastPurchases = [
  { id: "circuit-breaker-20a", name: "20A Circuit Breaker" },
  { id: "electrical-tape", name: "Electrical Tape (5-pack)" },
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Sparkles className="mr-2 h-4 w-4" />
      )}
      Get AI Recommendations
    </Button>
  );
}

export function RecommendationEngine() {
  const [open, setOpen] = useState(false);
  const initialState = { message: "", error: "", recommendations: undefined };
  const [state, dispatch] = useFormState(getRecommendations, initialState);
  
  const recommendations = useMemo(() => state?.recommendations?.recommendedProducts, [state]);

  useEffect(() => {
    if (state?.error || state?.message) {
      // Handle messages, e.g., show a toast
    }
  }, [state]);

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      // Reset form state when dialog is closed
      dispatch({ message: "", error: "", recommendations: undefined });
    }
    setOpen(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full max-w-xs mx-auto">
          <Bot className="mr-2 h-5 w-5" />
          Find Products with AI
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>AI-Powered Recommendations</DialogTitle>
          <DialogDescription>
            Select items from your activity to get personalized product recommendations.
          </DialogDescription>
        </DialogHeader>

        {(!recommendations || recommendations.length === 0) ? (
            <form action={dispatch} className="grid md:grid-cols-2 gap-8 overflow-y-auto px-1 py-4">
            <div className="space-y-4">
                <h3 className="font-semibold">Your Browsing History</h3>
                <div className="space-y-3">
                {mockBrowsingHistory.map((item) => (
                    <div key={item.id} className="flex items-center space-x-2">
                    <Checkbox id={`history-${item.id}`} name="history" value={item.id} />
                    <Label htmlFor={`history-${item.id}`} className="font-normal">{item.name}</Label>
                    </div>
                ))}
                </div>
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold">Your Past Purchases</h3>
                <div className="space-y-3">
                {mockPastPurchases.map((item) => (
                    <div key={item.id} className="flex items-center space-x-2">
                    <Checkbox id={`purchase-${item.id}`} name="purchases" value={item.id} />
                    <Label htmlFor={`purchase-${item.id}`} className="font-normal">{item.name}</Label>
                    </div>
                ))}
                </div>
            </div>
            <div className="md:col-span-2">
              <SubmitButton />
              {state?.message && <p className="text-sm text-muted-foreground mt-2 text-center">{state.message}</p>}
              {state?.error && <p className="text-sm text-destructive mt-2 text-center">{state.error}</p>}
            </div>
            </form>
        ) : (
            <div className="flex-grow overflow-y-auto p-1">
                <Alert className="mb-4 bg-primary/10 border-primary/20">
                    <Sparkles className="h-4 w-4 !text-primary" />
                    <AlertTitle>Here are your recommendations!</AlertTitle>
                    <AlertDescription>
                        Based on your selections, our AI thinks you&apos;ll love these products.
                    </AlertDescription>
                </Alert>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {recommendations.map((product) => (
                        <Card key={product.productId} className="overflow-hidden">
                            <CardContent className="p-0">
                                <div className="relative aspect-video w-full">
                                    <Image src={product.productImage} alt={product.productName} fill className="object-cover" />
                                </div>
                                <div className="p-4">
                                    <h4 className="font-semibold truncate">{product.productName}</h4>
                                    <p className="text-sm text-muted-foreground h-10 overflow-hidden text-ellipsis">{product.productDescription}</p>
                                    <div className="flex justify-between items-center mt-4">
                                        <p className="text-lg font-bold text-primary">${product.productPrice.toFixed(2)}</p>
                                        <Button size="sm"><ShoppingCart className="h-4 w-4"/></Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        )}
        
        {recommendations && recommendations.length > 0 && (
            <DialogFooter>
                <form action={dispatch}>
                    <Button type="submit" variant="outline">Start Over</Button>
                </form>
            </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
