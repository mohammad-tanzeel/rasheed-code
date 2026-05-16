import joi from '@hapi/joi';

const updateOfferStatus = joi.object({
  jobOfferSSKey: joi.string().required(),
  isAccepted: joi.boolean().required().valid(true, false),
  rejectionReasonId: joi.number().when('isAccepted', {
    is: false,
    then: joi.required(),
    otherwise: joi.optional(),
  }),
  rejectionResonDetail: joi.string().when('rejectionReasonId', {
    is: joi.exist(),
    then: joi.optional(),
    otherwise: joi.forbidden(),
  }),
});

const getOffers = joi.object({
  page: joi.number().optional().default('1'),
  jobSSKey: joi.string().required(),
});

export default {
  updateOfferStatus,
  getOffers,
};
