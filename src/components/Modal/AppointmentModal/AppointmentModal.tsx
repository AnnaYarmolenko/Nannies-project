import { useForm } from 'react-hook-form';
import type { InferType } from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Controller } from 'react-hook-form';
import { appointmentSchema } from '@/schemas/modals.schema';
import Modal from '../Modal';
import { Button } from '@/components/Button/Button';
import styles from './AppointmentModal.module.css';
import type { NannyWithId } from '@/types/nanny';
import { TimeDropdown } from '@/components/TimeDropdown/TimeDropdown';

interface AppointmentModalProps {
  nanny: NannyWithId;
  onClose: () => void;
}

type FormData = InferType<typeof appointmentSchema>;

export function AppointmentModal({ onClose, nanny }: AppointmentModalProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(appointmentSchema),
  });
  const onSubmit = (data: FormData) => {
    try {
      console.log('Form data:', data);
      onClose();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Modal onClose={onClose} size="lg">
      <h2 className={styles.title}>Make an appointment with a babysitter</h2>
      <p className={styles.text}>
        Arranging a meeting with a caregiver for your child is the first step to
        creating a safe and comfortable environment. Fill out the form below so
        we can match you with the perfect care partner.
      </p>
      <div className={styles.nannyContainer}>
        <img
          src={nanny.avatar_url}
          alt="Nanny avatar"
          className={styles.avatar}
        />
        <div className={styles.nannyInfo}>
          <p className={styles.nanny}>Your nanny</p>
          <p className={styles.nannyName}>{nanny.name}</p>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.inputs}>
          <div className={styles.inputContainer}>
            <div className={styles.field}>
              <input {...register('address')} placeholder="Address" />
              {errors.address && (
                <p className={styles.error}>{errors.address.message}</p>
              )}
            </div>
            <div className={styles.field}>
              <input type="tel" {...register('phone')} placeholder="+380" />
              {errors.phone && (
                <p className={styles.error}>{errors.phone.message}</p>
              )}
            </div>
          </div>

          <div className={styles.inputContainer}>
            <div className={styles.field}>
              <input {...register('age')} placeholder="Child's age" />
              {errors.age && (
                <p className={styles.error}>{errors.age.message}</p>
              )}
            </div>

            <div className={styles.input}>
              <Controller
                control={control}
                name="time"
                defaultValue="00:00"
                render={({ field }) => (
                  <TimeDropdown value={field.value} onChange={field.onChange} />
                )}
              />
              {errors.time && (
                <p className={styles.error}>{errors.time.message}</p>
              )}
            </div>
          </div>
          <div className={styles.field}>
            <input type="email" {...register('email')} placeholder="Email" />
            {errors.email && (
              <p className={styles.error}>{errors.email.message}</p>
            )}
          </div>

          <div className={styles.field}>
            <input
              type="text"
              {...register('name')}
              placeholder="Father's or mother's name"
            />
            {errors.name && (
              <p className={styles.error}>{errors.name.message}</p>
            )}
          </div>

          <textarea {...register('comment')} placeholder="Comment" />
        </div>

        <Button type="submit" disabled={isSubmitting} className={styles.button}>
          {isSubmitting ? 'Sending...' : 'Send'}
        </Button>
      </form>
    </Modal>
  );
}
