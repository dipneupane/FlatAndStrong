import { Button } from '@/components/ui/button';
import { useGetExerciseByIdQuery } from '@/store/services/exerrciseCatalog'
import { useParams } from 'next/navigation';
import React, { useMemo } from 'react'
import { FaCheck } from "react-icons/fa";
import { CiEdit } from "react-icons/ci";


import { ImCross } from "react-icons/im";
import { Badge } from '@/components/ui/badge';

const ExerciseUpdateForm = () => {
  const { id } = useParams();
  const { data: exersizeData } = useGetExerciseByIdQuery(Number(id));
  const exerciseDetails = useMemo(() => exersizeData ?? null, [exersizeData])
  console.log("exersizeData", exersizeData)
  return (
    <div className='flex flex-col gap-3'>
      {
        exerciseDetails?.items.map((data) => {
          return <div key={data.title} className='flex justify-between items-center border rounded-sm px-3 py-2'>
            <div className='flex justify-between items-center gap-3'>
              <p>{data.title}</p>
              {
                data?.count &&  <b>({data?.count})</b>
              }
             
            </div>
            <div className='flex justify-between items-center gap-3'>
              {
                data.isComplete ?
                  <Badge variant="outline">Complete</Badge>
                  :
                   <Badge variant="destructive">InComplete</Badge>


              }
              <Button variant="outline"><CiEdit />
              </Button>
              
            </div>
          </div>
        })
      }
    </div>
  )
}

export default ExerciseUpdateForm
