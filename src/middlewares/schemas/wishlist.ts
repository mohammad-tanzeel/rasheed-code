import joi from '@hapi/joi';

const saveWishlist = joi.object({
  vacancySSKey: joi.string().required(),
});

const deleteWishlist = joi.object({
  id: joi.string().required(),
});

export default {
  saveWishlist,
  deleteWishlist,
};
