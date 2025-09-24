"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Activity, AlertTriangle, Heart, Plus, X } from 'lucide-react';

import { healthReportSchema, type HealthReportForm, Disease } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

// Common symptoms for water-related diseases
const commonSymptoms = [
  'Diarrhea',
  'Vomiting', 
  'Nausea',
  'Abdominal pain',
  'Fever',
  'Headache',
  'Dehydration',
  'Fatigue',
  'Loss of appetite',
  'Muscle cramps',
  'Dizziness',
  'Blood in stool',
  'Jaundice (yellowing of skin/eyes)',
  'Dark urine',
  'Joint pain'
];

// Disease descriptions for better understanding
const diseaseDescriptions = {
  CHOLERA: 'Acute diarrheal infection caused by ingesting contaminated food or water',
  DYSENTERY: 'Intestinal infection causing severe diarrhea with blood and mucus',
  TYPHOID: 'Bacterial infection spread through contaminated food and water',
  HEPATITIS_A: 'Viral liver infection spread through contaminated water and food',
  GIARDIASIS: 'Parasitic infection of the small intestine from contaminated water',
  CRYPTOSPORIDIOSIS: 'Parasitic disease causing diarrheal illness from contaminated water',
  OTHER: 'Other water-related health condition not listed above'
};

interface HealthReportFormProps {
  onSubmit?: (data: HealthReportForm) => void;
  className?: string;
}

function HealthReportForm({ onSubmit, className }: HealthReportFormProps) {
  const [customSymptoms, setCustomSymptoms] = useState<string[]>([]);
  const [newSymptom, setNewSymptom] = useState('');

  const form = useForm<HealthReportForm>({
    resolver: zodResolver(healthReportSchema),
    defaultValues: {
      symptoms: [],
      diseasePredicted: undefined,
      severity: 5,
      additionalNotes: '',
    },
  });

  const handleSubmit = (data: HealthReportForm) => {
    console.log('Health Report Data:', data);
    onSubmit?.(data);
  };

  const addCustomSymptom = () => {
    if (newSymptom.trim() && !customSymptoms.includes(newSymptom.trim())) {
      const symptom = newSymptom.trim();
      setCustomSymptoms([...customSymptoms, symptom]);
      
      // Add to form symptoms
      const currentSymptoms = form.getValues('symptoms');
      form.setValue('symptoms', [...currentSymptoms, symptom]);
      
      setNewSymptom('');
    }
  };

  const removeCustomSymptom = (symptom: string) => {
    setCustomSymptoms(customSymptoms.filter(s => s !== symptom));
    
    // Remove from form symptoms
    const currentSymptoms = form.getValues('symptoms');
    form.setValue('symptoms', currentSymptoms.filter(s => s !== symptom));
  };

  const handleSymptomChange = (symptom: string, checked: boolean) => {
    const currentSymptoms = form.getValues('symptoms');
    if (checked) {
      form.setValue('symptoms', [...currentSymptoms, symptom]);
    } else {
      form.setValue('symptoms', currentSymptoms.filter(s => s !== symptom));
    }
  };

  return (
    <Card className={`w-full max-w-4xl mx-auto water-card ${className}`}>
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <Heart className="h-8 w-8 text-primary" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Health Report Form
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Report your health symptoms to help monitor water-related health issues in your community
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            
            {/* Symptoms Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Symptoms</h3>
              </div>
              
              <FormField
                control={form.control}
                name="symptoms"
                render={() => (
                  <FormItem>
                    <FormLabel>Select all symptoms you are experiencing</FormLabel>
                    <FormDescription>
                      Choose from common water-related symptoms or add your own
                    </FormDescription>
                    
                    {/* Common Symptoms Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 p-4 border rounded-lg bg-muted/20">
                      {commonSymptoms.map((symptom) => (
                        <FormField
                          key={symptom}
                          control={form.control}
                          name="symptoms"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(symptom)}
                                  onCheckedChange={(checked) => 
                                    handleSymptomChange(symptom, checked as boolean)
                                  }
                                />
                              </FormControl>
                              <FormLabel className="text-sm font-normal">
                                {symptom}
                              </FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>

                    {/* Custom Symptoms */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium">Add Custom Symptoms</h4>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter a custom symptom..."
                          value={newSymptom}
                          onChange={(e) => setNewSymptom(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSymptom())}
                          className="flex-1"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={addCustomSymptom}
                          disabled={!newSymptom.trim()}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {/* Display Custom Symptoms */}
                      {customSymptoms.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {customSymptoms.map((symptom) => (
                            <div
                              key={symptom}
                              className="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                            >
                              <span>{symptom}</span>
                              <button
                                type="button"
                                onClick={() => removeCustomSymptom(symptom)}
                                className="hover:bg-primary/20 rounded-full p-0.5"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Disease Prediction Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                <h3 className="text-lg font-semibold">Suspected Condition</h3>
              </div>
              
              <FormField
                control={form.control}
                name="diseasePredicted"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What condition do you suspect? *</FormLabel>
                    <FormDescription>
                      Based on your symptoms, select the most likely water-related condition
                    </FormDescription>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a suspected condition" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(Disease).map(([key, value]) => (
                          <SelectItem key={value} value={value}>
                            <div className="flex flex-col items-start">
                              <span className="font-medium">
                                {key.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {diseaseDescriptions[value]}
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Severity Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Severity Assessment</h3>
              
              <FormField
                control={form.control}
                name="severity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rate the severity of your symptoms (0-10) *</FormLabel>
                    <FormDescription>
                      0 = No symptoms, 5 = Moderate, 10 = Severe/Emergency
                    </FormDescription>
                    <FormControl>
                      <div className="space-y-2">
                        <input
                          type="range"
                          min="0"
                          max="10"
                          step="0.5"
                          value={field.value}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>0 (None)</span>
                          <span>5 (Moderate)</span>
                          <span>10 (Severe)</span>
                        </div>
                        <div className="text-center">
                          <span className={`text-lg font-bold ${
                            field.value <= 3 ? 'text-green-600' :
                            field.value <= 6 ? 'text-yellow-600' :
                            field.value <= 8 ? 'text-orange-600' : 'text-red-600'
                          }`}>
                            {field.value}/10
                          </span>
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Additional Notes */}
            <FormField
              control={form.control}
              name="additionalNotes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Notes (Optional)</FormLabel>
                  <FormDescription>
                    Any additional information about your symptoms, when they started, or potential causes
                  </FormDescription>
                  <FormControl>
                    <textarea
                      {...field}
                      placeholder="Describe any additional details about your condition..."
                      className="min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <div className="flex justify-end pt-6">
              <Button 
                type="submit" 
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              >
                Submit Health Report
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

export default HealthReportForm;
