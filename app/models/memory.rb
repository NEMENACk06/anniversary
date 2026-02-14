class Memory < ApplicationRecord
  has_one_attached :image

  validates :title, presence: true
  validates :date, presence: true

  default_scope { order(position: :asc) }
end
