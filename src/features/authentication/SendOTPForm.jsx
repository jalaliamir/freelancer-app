/* eslint-disable no-unused-vars */
import TextField from '../../ui/TextField';

import Loading from '../../ui/Loading';

function SendOTPForm({ isSendingOtp, register, onSubmit, errors }) {
  return (
    <div>
      <form className="space-y-8" onSubmit={onSubmit}>
        <TextField
          label="شماره موبایل"
          name="phoneNumber"
          register={register}
          errors={errors}
          validationSchema={{
            required: 'شماره موبایل الزامی است',
            pattern: {
              value: /^09\d{9}$/,
              message:
                'شماره موبایل معتبر نیست (باید با 09 شروع شود و 11 رقم باشد)',
            },
          }}
        />
        {isSendingOtp ? (
          <Loading />
        ) : (
          <button type="submit" className="btn btn--primary w-full">
            ارسال کد تایید
          </button>
        )}
      </form>
    </div>
  );
}

export default SendOTPForm;
