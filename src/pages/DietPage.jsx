import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import api from '../lib/axios';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { getFriendlyErrorMessage } from '../lib/utils';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Select } from '../components/ui/Select';
import { Input } from '../components/ui/Input';
import { Utensils, Sparkles, Plus, Clock, DollarSign, Globe, Home, Calendar, Zap, AlertTriangle, UserCheck } from 'lucide-react';

export const DietPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [diet, setDiet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Manual Macro State
  const [calories, setCalories] = useState('2400');
  const [protein, setProtein] = useState('165');
  const [carbs, setCarbs] = useState('250');
  const [fats, setFats] = useState('70');

  // AI Diet Synthesis Preferences
  const [dietGoal, setDietGoal] = useState('Weight Loss & Fat Loss (Caloric Deficit)');
  const [dietType, setDietType] = useState('Vegetarian');
  const [cuisine, setCuisine] = useState('Indian');
  const [budgetLevel, setBudgetLevel] = useState('Moderate');
  const [livingSetup, setLivingSetup] = useState('1BHK Self-Cooking');
  const [wheyScoops, setWheyScoops] = useState('1 Scoop (25g Protein)');
  const [selectedNonVegDays, setSelectedNonVegDays] = useState(['Wed', 'Fri', 'Sun']);
  const [selectedWheyDays, setSelectedWheyDays] = useState(['Mon', 'Wed', 'Fri', 'Sat']);

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const isScheduleAllowed = ['Non-Vegetarian', 'Eggetarian', 'Pescatarian'].includes(dietType);
  const isWheyAllowed = wheyScoops !== 'No Whey (Whole Foods Only)';

  const toggleNonVegDay = (day) => {
    if (selectedNonVegDays.includes(day)) {
      setSelectedNonVegDays(selectedNonVegDays.filter((d) => d !== day));
    } else {
      setSelectedNonVegDays([...selectedNonVegDays, day]);
    }
  };

  const toggleWheyDay = (day) => {
    if (selectedWheyDays.includes(day)) {
      setSelectedWheyDays(selectedWheyDays.filter((d) => d !== day));
    } else {
      setSelectedWheyDays([...selectedWheyDays, day]);
    }
  };

  useEffect(() => {
    fetchDiet();
  }, []);

  const fetchDiet = async () => {
    try {
      const res = await api.get('/diet');
      if (res.data.success && res.data.data.length > 0) {
        setDiet(res.data.data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAI = async (e) => {
    if (e) e.preventDefault();
    if (!user?.isProfileSetup) {
      showToast('Please set up your profile biometrics before generating your nutrition plan.', 'warning');
      return;
    }

    setGenerating(true);
    try {
      const nonVegScheduleText = selectedNonVegDays.length > 0 ? selectedNonVegDays.join(', ') : 'Everyday';
      const wheyDaysText = isWheyAllowed ? (selectedWheyDays.length > 0 ? selectedWheyDays.join(', ') : 'Everyday') : 'No Whey';

      const res = await api.post('/ai/diet-plan', {
        goal: dietGoal,
        dietType,
        cuisine,
        budgetLevel,
        livingSetup,
        wheyScoops,
        wheyDays: wheyDaysText,
        nonVegDays: isScheduleAllowed ? nonVegScheduleText : 'N/A',
      });

      if (res.data.success) {
        const generated = res.data.data;
        const savedRes = await api.post('/diet', generated);
        if (savedRes.data.success) {
          setDiet(savedRes.data.data);
          setIsAiModalOpen(false);
          showToast('Your personalized meal plan is ready!', 'success');
        }
      }
    } catch (err) {
      showToast(getFriendlyErrorMessage(err, "We couldn't generate your nutrition plan right now. Please try again."), 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveManualDiet = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await api.post('/diet', {
        calories,
        protein: `${protein}g`,
        carbs: `${carbs}g`,
        fats: `${fats}g`,
        dietType,
        cuisine,
        budgetLevel,
        livingSetup,
        wheyScoops,
        wheyDays: selectedWheyDays.join(', '),
        nonVegDays: selectedNonVegDays.join(', '),
        goal: dietGoal,
      });

      if (res.data.success) {
        setDiet(res.data.data);
        setIsModalOpen(false);
        showToast('Macro targets saved successfully!', 'success');
      }
    } catch (err) {
      showToast(getFriendlyErrorMessage(err, "We couldn't save your nutrition targets. Please try again."), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-xs text-[#6B6B6B] font-body">Loading nutrition targets...</div>;
  }

  const meals = diet?.meals || [
    { name: 'Breakfast', time: '08:00 AM', items: ['2 Paneer Parathas with Curd', '1 Cup Oats Shake'], calories: '550', protein: '38g' },
    { name: 'Lunch', time: '01:00 PM', items: ['Dal Tadka + 2 Multigrain Rotis', '1 Bowl Paneer Tikka Salad'], calories: '650', protein: '52g' },
    { name: 'Dinner', time: '08:00 PM', items: ['Mix Veg Soya Curry', '1 Cup Brown Rice', 'Cucumber Raita'], calories: '650', protein: '45g' },
  ];

  const getScheduleLabel = () => {
    if (dietType === 'Eggetarian') return 'Select Egg Allowed Days';
    if (dietType === 'Pescatarian') return 'Select Fish / Seafood Allowed Days';
    return 'Select Non-Veg Allowed Days';
  };

  return (
    <div className="space-y-8 font-body">
      {/* Profile Setup Protection Warning Banner */}
      {!user?.isProfileSetup && (
        <div className="p-4 bg-[#8C6A66]/10 border border-[#8C6A66]/30 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-xs text-[#171717] dark:text-white">
            <div className="w-8 h-8 rounded-xl bg-[#8C6A66] text-white flex items-center justify-center shrink-0">
              <AlertTriangle size={18} />
            </div>
            <div>
              <p className="font-bold text-sm text-[#8C6A66] font-heading">Profile Biometrics Setup Required</p>
              <p className="text-[#6B6B6B] dark:text-[#A3A3A3]">You must complete your age, weight, height, and fitness goals in your profile before generating nutrition plans.</p>
            </div>
          </div>
          <Link to="/profile">
            <Button variant="accent" size="sm">
              <UserCheck size={16} /> Complete Profile Now
            </Button>
          </Link>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E6E2] dark:border-[#262626] pb-6">
        <div>
          <span className="text-xs font-semibold text-[#7B6A58] dark:text-[#C5B39E] uppercase tracking-wider font-body">Metabolic Fuel</span>
          <h1 className="text-3xl font-bold text-[#171717] dark:text-white tracking-tight mt-1 font-heading">Nutrition & Diet Studio</h1>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="accent"
            size="md"
            onClick={() => setIsAiModalOpen(true)}
            disabled={!user?.isProfileSetup}
            title={!user?.isProfileSetup ? 'Set up your profile first' : ''}
          >
            <Sparkles size={16} /> Generate Meal Plan
          </Button>
          <Button variant="secondary" size="md" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} /> Set Custom Macros
          </Button>
        </div>
      </div>

      {/* Macro Breakdown Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="mb-2">
            <span className="text-[11px] font-bold text-[#6B6B6B] uppercase tracking-wider">Caloric Target</span>
            <CardTitle className="text-3xl font-bold font-heading">{diet?.calories || '2400'} kcal</CardTitle>
          </CardHeader>
          <p className="text-xs text-[#6B6B6B] mt-2">Daily baseline expenditure</p>
        </Card>

        <Card>
          <CardHeader className="mb-2">
            <span className="text-[11px] font-bold text-[#6B6B6B] uppercase tracking-wider">Protein Target</span>
            <CardTitle className="text-3xl font-bold font-heading">{diet?.protein || '165g'}</CardTitle>
          </CardHeader>
          <p className="text-xs text-[#6B6B6B] mt-2">Muscle repair synthesis</p>
        </Card>

        <Card>
          <CardHeader className="mb-2">
            <span className="text-[11px] font-bold text-[#6B6B6B] uppercase tracking-wider">Carbohydrates</span>
            <CardTitle className="text-3xl font-bold font-heading">{diet?.carbs || '250g'}</CardTitle>
          </CardHeader>
          <p className="text-xs text-[#6B6B6B] mt-2">Glycogen energy store</p>
        </Card>

        <Card>
          <CardHeader className="mb-2">
            <span className="text-[11px] font-bold text-[#6B6B6B] uppercase tracking-wider">Essential Fats</span>
            <CardTitle className="text-3xl font-bold font-heading">{diet?.fats || '70g'}</CardTitle>
          </CardHeader>
          <p className="text-xs text-[#6B6B6B] mt-2">Hormonal balance support</p>
        </Card>
      </div>

      {/* Diet Plan Summary Banner */}
      {diet && (
        <div className="p-4 bg-white dark:bg-[#171717] border border-[#E8E6E2] dark:border-[#262626] rounded-2xl flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="accent">{diet.dietType || 'Vegetarian'}</Badge>
            <span className="flex items-center space-x-1 font-bold text-[#171717] dark:text-white">
              <Globe size={14} className="text-[#7B6A58] dark:text-[#C5B39E]" />
              <span>{diet.cuisine || 'Indian'}</span>
            </span>
            <span className="flex items-center space-x-1 font-bold text-[#171717] dark:text-white">
              <DollarSign size={14} className="text-[#7B6A58] dark:text-[#C5B39E]" />
              <span>{diet.budgetLevel || 'Moderate'}</span>
            </span>
            <span className="flex items-center space-x-1 font-bold text-[#171717] dark:text-white">
              <Home size={14} className="text-[#7B6A58] dark:text-[#C5B39E]" />
              <span>{diet.livingSetup || '1BHK Self-Cooking'}</span>
            </span>
            <span className="flex items-center space-x-1 font-bold text-[#171717] dark:text-white">
              <Zap size={14} className="text-[#7B6A58] dark:text-[#C5B39E]" />
              <span>Whey: {diet.wheyScoops || '1 Scoop'} ({diet.wheyDays || 'Workout Days'})</span>
            </span>
            {diet.nonVegDays && diet.nonVegDays !== 'N/A' && (
              <span className="flex items-center space-x-1 font-bold text-[#7B6A58] dark:text-[#C5B39E]">
                <Calendar size={14} />
                <span>Allowed Days: {diet.nonVegDays}</span>
              </span>
            )}
          </div>
          <span className="text-[#6B6B6B] dark:text-[#A3A3A3]">Goal: <strong>{diet.goal || 'Maintenance'}</strong></span>
        </div>
      )}

      {/* Structured Meal Plan */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between border-b border-[#E8E6E2] dark:border-[#262626] pb-4">
          <div>
            <CardTitle className="text-xl font-bold font-heading">Daily Meal Architecture</CardTitle>
            <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mt-0.5">Custom meal timings & items based on biometrics and preferences</p>
          </div>
          <Badge variant="secondary">{diet?.dietType || 'Vegetarian'}</Badge>
        </CardHeader>

        <CardContent className="pt-6 space-y-4">
          {meals.map((meal, idx) => (
            <div key={idx} className="p-4 bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-base text-[#171717] dark:text-white font-heading">{meal.name}</span>
                  <span className="text-xs text-[#7B6A58] dark:text-[#C5B39E] font-semibold flex items-center gap-1 font-body">
                    <Clock size={12} /> {meal.time || 'Meal'}
                  </span>
                </div>
                <ul className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] list-disc list-inside space-y-0.5 font-body">
                  {Array.isArray(meal.items) ? (
                    meal.items.map((item, i) => <li key={i}>{item}</li>)
                  ) : (
                    <li>{meal.items}</li>
                  )}
                </ul>
              </div>

              <div className="flex items-center space-x-4 text-xs font-semibold text-[#171717] dark:text-white shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 font-body">
                <span>{meal.calories} kcal</span>
                <span className="text-[#7B6A58] dark:text-[#C5B39E]">{meal.protein} Protein</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Personalized Meal Plan Preferences Modal */}
      <Modal isOpen={isAiModalOpen} onClose={() => setIsAiModalOpen(false)} title="Generate Personalized Meal Plan">
        <form onSubmit={handleGenerateAI} className="space-y-4">
          <Select
            label="Diet Goal & Metabolic Objective"
            value={dietGoal}
            onChange={(e) => setDietGoal(e.target.value)}
            options={[
              { label: 'Weight Loss & Fat Loss (Caloric Deficit)', value: 'Weight Loss & Fat Loss' },
              { label: 'Muscle Gain & Hypertrophy (Caloric Surplus)', value: 'Muscle Gain & Hypertrophy' },
              { label: 'Muscle Recovery & Body Recomposition', value: 'Muscle Recovery & Recomposition' },
              { label: 'Athletic Endurance & Performance', value: 'Athletic Performance' },
            ]}
          />

          <Select
            label="Dietary Preference (Veg / Non-Veg / Eggetarian / Pescatarian)"
            value={dietType}
            onChange={(e) => setDietType(e.target.value)}
            options={[
              { label: 'Vegetarian (Pure Veg)', value: 'Vegetarian' },
              { label: 'Non-Vegetarian (High Protein Non-Veg)', value: 'Non-Vegetarian' },
              { label: 'Eggetarian (Veg + Eggs on specific days)', value: 'Eggetarian' },
              { label: 'Pescatarian (Veg + Fish/Seafood on specific days)', value: 'Pescatarian' },
              { label: 'Vegan (Plant-Based)', value: 'Vegan' },
            ]}
          />

          {isScheduleAllowed && (
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#171717]">{getScheduleLabel()}</label>
              <div className="flex flex-wrap gap-2 pt-1">
                {daysOfWeek.map((day) => {
                  const isSelected = selectedNonVegDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleNonVegDay(day)}
                      className={`px-3.5 py-1.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#171717] dark:bg-white text-[#F7F6F3] dark:text-[#171717] border-[#171717] dark:border-white shadow-2xs font-heading'
                          : 'bg-white dark:bg-[#262626] text-[#6B6B6B] dark:text-[#A3A3A3] border-[#E8E6E2] dark:border-[#333333] hover:bg-[#F1EFEA] dark:hover:bg-[#333333]'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3] mt-1">Selected days will include your preferred protein source; unselected days will feature vegetarian protein.</p>
            </div>
          )}

          <Select
            label="Whey Protein Supplementation"
            value={wheyScoops}
            onChange={(e) => setWheyScoops(e.target.value)}
            options={[
              { label: 'No Whey (Whole Foods Only - Zero Powder)', value: 'No Whey (Whole Foods Only)' },
              { label: '1 Scoop / Day (~25g Protein)', value: '1 Scoop (25g Protein)' },
              { label: '2 Scoops / Day (~50g Protein)', value: '2 Scoops (50g Protein)' },
              { label: '3 Scoops / Day (~75g Protein)', value: '3 Scoops (75g Protein)' },
            ]}
          />

          {isWheyAllowed && (
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#171717] dark:text-white">Select Whey Consumption Days</label>
              <div className="flex flex-wrap gap-2 pt-1">
                {daysOfWeek.map((day) => {
                  const isSelected = selectedWheyDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleWheyDay(day)}
                      className={`px-3.5 py-1.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#7B6A58] text-white border-[#7B6A58] shadow-2xs font-heading'
                          : 'bg-white dark:bg-[#262626] text-[#6B6B6B] dark:text-[#A3A3A3] border-[#E8E6E2] dark:border-[#333333] hover:bg-[#F1EFEA] dark:hover:bg-[#333333]'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3] mt-1">Whey protein scoops will be scheduled only on selected days (e.g. post-workout days).</p>
            </div>
          )}

          <Select
            label="Nationality / Regional Cuisine"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            options={[
              { label: 'Indian (North / South Indian)', value: 'Indian' },
              { label: 'Asian (Japanese / Chinese / Thai)', value: 'Asian' },
              { label: 'Mediterranean (Greek / Healthy Oils)', value: 'Mediterranean' },
              { label: 'Italian', value: 'Italian' },
              { label: 'Mexican', value: 'Mexican' },
              { label: 'Middle Eastern', value: 'Middle Eastern' },
              { label: 'Western / American', value: 'Western' },
              { label: 'Global / Fusion', value: 'Global' },
            ]}
          />

          <Select
            label="Living & Cooking Environment"
            value={livingSetup}
            onChange={(e) => setLivingSetup(e.target.value)}
            options={[
              { label: '1BHK / Apartment (Self-Cooking on Gas Stove)', value: '1BHK Self-Cooking' },
              { label: 'PG / Hostel (No Gas Stove / Kettle / Microwave Assembly)', value: 'PG Hostel (No Gas)' },
              { label: 'Home / Living with Family (Home Cooked Meals)', value: 'Home Family Cooked' },
              { label: 'Tiffin Service / Mess / Ordering Out', value: 'Tiffin Mess Service' },
            ]}
          />

          <Select
            label="Budget Level"
            value={budgetLevel}
            onChange={(e) => setBudgetLevel(e.target.value)}
            options={[
              { label: 'Student / Budget Friendly (Low Cost)', value: 'Budget Friendly' },
              { label: 'Moderate (Standard Balanced)', value: 'Moderate' },
              { label: 'Premium (Organic & Specialty Ingredients)', value: 'Premium Organic' },
            ]}
          />

          <div className="pt-2 flex justify-end space-x-2">
            <Button variant="secondary" size="md" type="button" onClick={() => setIsAiModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="accent" size="md" isLoading={generating}>
              <Sparkles size={16} /> Generate Meal Plan
            </Button>
          </div>
        </form>
      </Modal>

      {/* Manual Custom Macro Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Set Custom Macro Targets">
        <form onSubmit={handleSaveManualDiet} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Calories (kcal)"
              type="text"
              required
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
            />
            <Input
              label="Protein (g)"
              type="text"
              required
              value={protein}
              onChange={(e) => setProtein(e.target.value)}
            />
            <Input
              label="Carbs (g)"
              type="text"
              required
              value={carbs}
              onChange={(e) => setCarbs(e.target.value)}
            />
            <Input
              label="Fats (g)"
              type="text"
              required
              value={fats}
              onChange={(e) => setFats(e.target.value)}
            />
          </div>

          <div className="pt-2 flex justify-end space-x-2">
            <Button variant="secondary" size="md" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" size="md" isLoading={submitting}>Save Targets</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DietPage;
