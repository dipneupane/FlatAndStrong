"use client"

import { useGetExerciseByIdQuery, useUpdateActiveStatusMutation } from '@/store/services/exerrciseCatalog';
import { useParams } from 'next/navigation';
import { useMemo } from 'react';

import { Badge } from '@/components/ui/badge';
import { CustomModalForExercise, EXERCISE_TYPE_ENUM } from './CustomModalForExercise';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const ExerciseUpdateForm = () => {
  const { id } = useParams<{ id: string }>();
  const { data: exersizeData, isLoading: isLoadingExercise } = useGetExerciseByIdQuery(Number(id));
  const [updateActiveStatus,{isLoading}] = useUpdateActiveStatusMutation();
  const exerciseDetails = useMemo(() => exersizeData ?? null, [exersizeData])

  const handleMarkAsComplete = async () => {
    if (!exersizeData) {
      toast("Load data first")
    }
    const markAsCompleteRes = await updateActiveStatus(Number(exersizeData?.id));
    if (markAsCompleteRes) {
      toast("Marked exercise as complete")
    }
  }
  if (isLoadingExercise) {
    return (
      <div className='flex flex-col gap-3'>
        <div className='flex justify-between items-center'>
          <Skeleton className='h-6 w-24' />
          <Skeleton className='h-9 w-36' />
        </div>
        {['sk-1', 'sk-2', 'sk-3', 'sk-4'].map((key) => (
          <div key={key} className='flex justify-between items-center border rounded-sm px-3 py-2'>
            <Skeleton className='h-5 w-32' />
            <Skeleton className='h-6 w-20' />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className='flex flex-col gap-3'>
      <div className='flex justify-between items-center'>
        <Badge variant={exerciseDetails?.isComplete ? 'outline' : 'destructive'}>{exerciseDetails?.isComplete ? "Complete" : "InComplete"}</Badge>
        <Button variant="outline" onClick={handleMarkAsComplete}>
          Mark As complete
          {
            isLoading && <Loader2 className="mr-2 size-4 animate-spin" />
          }
        </Button>
      </div>
      {
        exerciseDetails?.items.map((data) => {
          const cleanTitle = data.title.replace(/^\d+\.\s*/, '');
          return <div key={data.title} className='flex justify-between items-center border rounded-sm px-3 py-2'>
            <div className='flex justify-between items-center gap-3'>
              <p>{data.title}</p>
              {
                data?.count && <b>({data?.count})</b>
              }

            </div>
            <div className='flex justify-between items-center gap-3'>
              <CustomModalForExercise exerciseType={cleanTitle as EXERCISE_TYPE_ENUM} />

              {
                data.isComplete ?
                  <Badge variant="outline">Complete</Badge>
                  :
                  <Badge variant="destructive">InComplete</Badge>


              }
            
            </div>
          </div>
        })
      }
    </div>
  )
}

export default ExerciseUpdateForm
